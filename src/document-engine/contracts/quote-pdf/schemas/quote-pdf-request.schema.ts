import { z } from "zod";
import { ModeSchema } from "../../shared/schemas/freight.schema.js";
import { QuoteDetailSchema } from "./quote-detail.schema.js";
import { QuoteTemplateConfigSchema } from "./quote-template-config.schema.js";

export const QuotePdfGenerateRequestSchema = z
	.object({
		documentType: z.literal("quote"),
		templateId: z.string(),
		language: z.string(),
		mode: ModeSchema,
		flavor: z.enum(["internal", "external"]).default("external"),
		templateConfig: QuoteTemplateConfigSchema,
		payload: QuoteDetailSchema,
	})
	.strict();

export type QuotePdfGenerateRequest = z.output<
	typeof QuotePdfGenerateRequestSchema
>;
