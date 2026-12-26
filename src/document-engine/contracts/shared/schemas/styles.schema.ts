import z from "zod";

import type {
	BlockStyleConfig,
	FieldStyleConfig,
	StyleProperties,
} from "../interfaces/styles.interface.js";

export const StyleConfigSchema = z.object({
	backgroundColor: z.string().optional(),
	backgroundOpacity: z.string().optional(),
	borderColor: z.string().optional(),
	borderWidth: z.string().optional(),
	borderRadius: z.string().optional(),
	fontFamily: z.string().optional(),
	fontStyle: z.string().optional(),
	color: z.string().optional(),
	fontSize: z.string().optional(),
	fontWeight: z.string().optional(),
	paddingTop: z.string().optional(),
	paddingBottom: z.string().optional(),
	paddingLeft: z.string().optional(),
	paddingRight: z.string().optional(),
	borderTop: z.string().optional(),
	borderBottom: z.string().optional(),
	borderLeft: z.string().optional(),
	borderRight: z.string().optional(),
}) satisfies z.ZodType<StyleProperties>;

export const BlockStyleConfigSchema = z.object({
	backgroundColor: z.string().optional(),
	backgroundOpacity: z.string().optional(),
	borderColor: z.string().optional(),
	borderWidth: z.string().optional(),
	borderRadius: z.string().optional(),
	fontFamily: z.string().optional(),
	fontStyle: z.string().optional(),
	color: z.string().optional(),
	fontSize: z.string().optional(),
	fontWeight: z.string().optional(),
	paddingTop: z.string().optional(),
	paddingBottom: z.string().optional(),
	paddingLeft: z.string().optional(),
	paddingRight: z.string().optional(),
	borderTop: z.string().optional(),
	borderBottom: z.string().optional(),
	borderLeft: z.string().optional(),
	borderRight: z.string().optional(),
	title: StyleConfigSchema.optional(),
	body: StyleConfigSchema.optional(),
	textStyles: StyleConfigSchema.optional(),
}) satisfies z.ZodType<BlockStyleConfig>;

export const FlatBlockStylesSchema = z.object({
	backgroundColor: z.string().optional(),
	backgroundOpacity: z.string().optional(),
	borderColor: z.string().optional(),
	borderWidth: z.string().optional(),
	borderRadius: z.string().optional(),
	fontFamily: z.string().optional(),
	fontStyle: z.string().optional(),
	color: z.string().optional(),
	fontSize: z.string().optional(),
	fontWeight: z.string().optional(),
	paddingTop: z.string().optional(),
	paddingBottom: z.string().optional(),
	paddingLeft: z.string().optional(),
	paddingRight: z.string().optional(),
	borderTop: z.string().optional(),
	borderBottom: z.string().optional(),
	borderLeft: z.string().optional(),
	borderRight: z.string().optional(),
	title: StyleConfigSchema.optional(),
	body: StyleConfigSchema.optional(),
	textStyles: StyleConfigSchema.optional(),
}) satisfies z.ZodType<BlockStyleConfig>;

export const FieldStyleConfigSchema = z.object({
	labelStyles: StyleConfigSchema.optional(),
	valueStyles: StyleConfigSchema.optional(),
	textStyles: StyleConfigSchema.optional(),
}) satisfies z.ZodType<FieldStyleConfig>;

export const SectionStyleConfigSchema = FlatBlockStylesSchema;
