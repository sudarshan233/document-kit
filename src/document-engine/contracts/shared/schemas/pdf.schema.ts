import z from "zod";

import type {
	BackgroundTheme,
	PdfSettings,
	PdfTheme,
	TextTheme,
} from "../interfaces/pdf.interface.js";

export const PdfSettingsConfigSchema = z.object({
	showFooter: z.boolean().optional().default(false),
	showTncSeparate: z.boolean().optional().default(false),
}) satisfies z.ZodType<PdfSettings>;

export const BackgroundThemeSchema = z.object({
	primary: z.string(),
	secondary: z.string().optional(),
	mainHeader: z.string().optional(),
	tableHeader: z.string().optional(),
	sectionHeader: z.string().optional(),
	meta: z.string().optional(),
}) satisfies z.ZodType<BackgroundTheme>;

export const TextThemeSchema = z.object({
	mainHeader: z.string().optional(),
	tableHeader: z.string().optional(),
	sectionHeader: z.string().optional(),
	meta: z.string().optional(),
}) satisfies z.ZodType<TextTheme>;

export const PdfThemeSchema = z.object({
	backgroundColor: BackgroundThemeSchema,
	textColor: TextThemeSchema,
}) satisfies z.ZodType<PdfTheme>;
