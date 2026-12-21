# Tech Stack & Engineering Standards — `document-kit`

This document explains the tools, branching strategy, safety checks, and contract rules used by `document-kit` (the shared document/PDF rendering library) and how it connects safely with `fd-frontend` (the frontend app that uses it).

---

## 1. Quick Overview

| Area | Choice | Replaces / Alternative | Why we chose it |
| --- | --- | --- | --- |
| **Package Manager** | `pnpm` | `npm`, `yarn` | Faster installs, smaller disk footprint, strict dependency rules, reliable lockfile. |
| **Lint, Format & Error Checks** | `Biome` | `ESLint` + `Prettier` | One single tool instead of two. Much faster, zero conflicting rules, simpler config. |
| **Git Hooks** | `Husky` | Manual checks / CI-only checks | Catches mistakes on your computer *before* a commit even reaches GitHub. |
| **Security Scanning** | `CodeQL` | Manual review / audit-only | Scans actual code paths for real security flaws and reports them in GitHub's Security tab. |
| **CI/CD Pipeline** | GitHub Actions (`ci.yml`, 3 phases) | Ad-hoc scripts / single giant job | Fails fast on cheap checks, keeps builds repeatable, and separates quality, testing, and security. |
| **Library Contract & Types** | Contract-first schema (`JSON Schema` + `.d.ts` + runtime validator like `Zod` + API report) | `OpenAPI` (HTTP-only) / undocumented plain JS | Gives library function calls the same safety OpenAPI gives HTTP APIs, catching version mismatches on PRs. |
| **Distribution** | Pinned version tags (Semantic Versioning) | Copy-pasting files / tracking moving branches | Prevents surprise breakages and makes rollbacks instant. |

*(For `fd-frontend`'s own hosting, Terraform, and GitHub Static Deployments setup, see `fd-frontend/docs/tech-stack.md`.)*

---

## 2. Why This Tech (and Not the Alternatives)

### Package Manager: `pnpm`
- **Why we use it:**
  - Stores each downloaded package once on your machine and links to it, making installs fast and saving disk space.
  - **Strict dependency isolation:** Code can only import packages it explicitly lists in `package.json`. This prevents "phantom dependencies" (accidentally using a package that only exists because another package pulled it in).
  - Supports `--frozen-lockfile` in CI so every developer and every GitHub build installs the *exact* same versions.
- **Why not `npm` or `yarn`:**
  - `npm` is slower and allows loose imports from nested packages.
  - `yarn` (Berry/PnP) adds extra tooling complexity that can trip up editor integrations and smaller libraries.

### Lint, Formatting & Error Checks: `Biome`
- **Why we use it:**
  - Combines **formatting** (spacing, quotes, line width) and **linting** (code bugs, unused variables, risky patterns) in one single fast tool.
  - One config file (`biome.json`), zero fights between formatter rules and linter rules.
- **Why not `ESLint` + `Prettier`:**
  - Keeping two tools in sync requires extra plugins (`eslint-config-prettier`, parser packages, etc.), slows down local commits and CI, and regularly breaks during upgrades.

### Git Hooks: `Husky`
- **Why we use it:**
  - Automatically runs quick checks (like Biome) every time you commit.
  - Catches simple formatting and syntax errors in seconds — before you push code and wait for CI.
- **Why not rely on CI alone:**
  - Waiting for GitHub Actions to flag a missing comma or unused import wastes time and clutters commit history with "fix lint" commits.

### Security Scanning: `CodeQL`
- **Why we use it:**
  - Understands how data actually flows through code (not just matching simple text patterns), catching real vulnerabilities like injection bugs or unsafe data handling.
  - Integrates directly with GitHub's **Security** tab and pull requests.
  - Runs on pushes, pull requests, and on a **weekly schedule** so newly discovered vulnerability patterns are caught even when nobody touches the code.
- **Why not rely only on `pnpm audit`:**
  - `pnpm audit` only checks known bugs in *third-party packages*. It cannot find security bugs written in *our own* code. We use **both** together.

### Library Contract & Type Generation (The OpenAPI Equivalent for Libraries)
- **The goal:** Just like `OpenAPI` lets a backend and frontend agree on API shapes and fail early if one changes, we want `document-kit` and `fd-frontend` to agree on every exported function and data shape — and **fail automatically on PR** if there is a version mismatch.
- **Why not `OpenAPI` directly:**
  - `OpenAPI` is built for network calls (URLs, HTTP verbs like `GET`/`POST`, headers, status codes).
  - `document-kit` is an **imported library**, not a web server. It exposes functions and data types directly inside `fd-frontend`. Forcing library functions into HTTP specs adds unnecessary complexity with no runtime benefit.
- **What we use instead (same safety, built for libraries):**
  1. **Single source of truth for data shapes (`JSON Schema` + runtime validator such as `Zod`)** — Defines every template config block, section, field, and function input/output. TypeScript types are generated/derived from this contract (so types and checks can never drift apart).
  2. **Generated TypeScript Declarations (`.d.ts`)** — Shipped inside every `document-kit` release so `fd-frontend` gets autocomplete and compile-time checks for every exported function.
  3. **Public API Snapshot (e.g., API Extractor `.api.md` or schema hash)** — Records every exported function signature and version. If someone adds, removes, or changes a field, CI sees the exact difference immediately.
  4. **Contract Version** — Each release carries both its library version (e.g. `v1.4.0`) and a **contract/schema version**.

---

## 3. How Version-Mismatch Protection Works Between `document-kit` and `fd-frontend`

```mermaid
flowchart LR
    DK["document-kit (Library)"] -->|"1. Generates contract + types + schema hash"| REL["Tagged Release (e.g. v1.2.0)"]
    REL -->|"2. Installed by exact version tag"| FE["fd-frontend (PR Check)"]
    FE -->|"3. Compares contract version & checks function types"| GATE{"Match?"}
    GATE -->|"Yes"| PASS["PR Passes"]
    GATE -->|"No (mismatch or new required field)"| FAIL["PR Fails Automatically"]
```

**What happens in practice when a new field is added to `document-kit`:**
1. A developer adds a field in `document-kit` and updates the schema/contract.
2. `document-kit` CI verifies that the **contract snapshot changed** and requires an appropriate version bump (following Semantic Versioning):
   - **Patch** (`1.0.1`): Bug fix, no contract change.
   - **Minor** (`1.1.0`): Backwards-compatible addition (e.g., new *optional* field).
   - **Major** (`2.0.0`): Breaking change (e.g., new *required* field, renamed or removed field/function).
3. A new version tag is published (never overwritten).
4. In `fd-frontend`, every Pull Request automatically runs:
   - **Contract version check:** Confirms the installed `document-kit` tag matches the contract version/hash `fd-frontend` declares it supports.
   - **Type check:** Runs TypeScript across `fd-frontend` against the exported `.d.ts` function signatures.
   - **Schema check:** Validates sample template configs against `document-kit`'s published JSON Schema.
5. If `fd-frontend` expects an older contract or misses a new required field, **the PR fails before it can be merged**.

---

## 4. Three-Phase CI Pipeline (`ci.yml`)

Every Pull Request and push runs through three clear phases. Later phases only start if the earlier ones pass, so problems are caught quickly and cheaply.

```mermaid
flowchart LR
    P1["Phase 1: Quality"] --> P2["Phase 2: Build & Test"] --> P3["Phase 3: Security & Verification"]
```

| Phase | What runs | Purpose |
| --- | --- | --- |
| **Phase 1 — Quality** | `pnpm install --frozen-lockfile`, `Biome` check (lint + format + errors), TypeScript type check, contract/schema check | Catch formatting, typing, and contract mistakes in seconds. |
| **Phase 2 — Build & Test** | Automated unit/contract tests, library build, verify generated `.d.ts` and schema artifacts match committed snapshot | Prove the library compiles cleanly and behaves as documented. |
| **Phase 3 — Security & Verification** | `pnpm audit` dependency check, release/tag verification (plus separate `codeql.yml` workflow) | Catch vulnerable dependencies and ensure releases are safe to consume. |

### Companion Workflow: `codeql.yml`
Kept in its own workflow file (GitHub's recommended pattern):
- Runs on **pushes** to main branches, **pull requests**, and a **weekly schedule**.
- Scans JavaScript/TypeScript code and publishes findings directly in GitHub's **Security** tab.

### CI Best Practices We Follow
- **Pinned runtime & package manager versions** (exact Node & pnpm versions so local and CI behave identically).
- **Caching** for the pnpm store to keep CI runs fast.
- **Concurrency cancellation** so pushing a new commit to a PR automatically cancels the outdated run.
- **Least-privilege permissions** (workflows only get read access unless a job explicitly needs write access, e.g., CodeQL uploading alerts).
- **No unverified commits to main branches** (protected branches require green CI + review).

---

## 5. Branching & Versioning

`document-kit` uses a three-branch promotion flow (matching `fd-frontend`):

```mermaid
flowchart LR
    FEAT["Feature Branch"] -->|"PR + CI"| DEV["development"]
    DEV -->|"PR + CI"| STG["staging"]
    STG -->|"PR + CI + Approval"| PROD["production"]
```

| Branch | Purpose | `document-kit` Tag Pattern |
| --- | --- | --- |
| **`development`** | Daily integration and early testing | Pre-release tags (e.g. `v1.2.0-dev.1`) |
| **`staging`** | Pre-release testing and sign-off | Release candidate tags (e.g. `v1.2.0-rc.1`) |
| **`production`** | Stable releases for live use | Stable release tags (e.g. `v1.2.0`) |

### Why Consumers Install Pinned Version Tags
- **Predictable builds:** Installing `v1.2.0` today produces the exact same build six months from now.
- **Safe rollbacks:** If a new version causes an issue, reverting is a one-line version change back to the previous tag.
- **Clear history:** Everyone can see *which* exact version of `document-kit` is used in each environment.
- **No surprise breakages:** Pushing to `document-kit` never silently breaks `fd-frontend` mid-sprint.

---

## 6. Summary of Industry Practices Followed

1. **Shift-left checks:** Catch issues as early as possible — local commit (`Husky` + `Biome`) → PR (`ci.yml` + `CodeQL`) → staging → production.
2. **Contract-first library design:** Changes to exported functions or data shapes are versioned, snapshotted, and checked automatically across repos.
3. **Immutable versioned releases:** Downstream apps always install pinned tags (Semantic Versioning), never floating branches.
4. **Fail-fast CI:** Cheap checks run first; builds and security audits run only after code quality passes.
5. **Defense in depth for security:** Combine code scanning (`CodeQL`), dependency audits (`pnpm audit`), frozen lockfiles, and minimal GitHub token permissions.
6. **Clear promotion path:** Changes graduate through `development` → `staging` → `production` with protections at each step.
