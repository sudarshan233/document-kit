import { z } from "zod";
import {
	PdfSettingsConfigSchema,
	PdfThemeSchema,
} from "../../shared/schemas/pdf.schema.js";
import { BlockConfigSchema } from "../../shared/schemas/template-config.schema.js";

export const QuoteTemplateConfigSchema = z.object({
	pdfSettings: PdfSettingsConfigSchema.optional().default({
		showFooter: false,
		showTncSeparate: false,
	}),
	theme: PdfThemeSchema,
	blocks: z.array(BlockConfigSchema),
});
