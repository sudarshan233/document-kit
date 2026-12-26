import z from "zod";
import type {
	FieldConfig,
	SectionConfig,
} from "../interfaces/template-config.interface.js";
import {
	FieldStyleConfigSchema,
	FlatBlockStylesSchema,
	SectionStyleConfigSchema,
} from "./styles.schema.js";
import { BlockTranslationMapSchema } from "./translation.schema.js";

export const FieldConfigSchema = z.object({
	fieldKey: z.string(),
	visible: z.boolean(),
	order: z.number(),
	styles: FieldStyleConfigSchema.optional(),
}) satisfies z.ZodType<FieldConfig>;

export const SectionConfigSchema = z.object({
	sectionId: z.string(),
	visible: z.boolean(),
	order: z.number(),
	fields: z.array(FieldConfigSchema),
	styles: SectionStyleConfigSchema.optional(),
}) satisfies z.ZodType<SectionConfig>;

export const FlatBlockSchema = z
	.object({
		blockId: z.string(),
		blockType: z.literal("FLAT"),
		visible: z.boolean(),
		order: z.number(),
		fields: z.array(FieldConfigSchema),
		styles: FlatBlockStylesSchema,
		translationMap: BlockTranslationMapSchema,
	})
	.strict();

export const SectionedBlockSchema = z.object({
	blockId: z.string(),
	blockType: z.literal("SECTION"),
	visible: z.boolean(),
	order: z.number(),
	sections: z.array(FieldConfigSchema),
	styles: FlatBlockStylesSchema,
	translationMap: BlockTranslationMapSchema,
});

export const BlockConfigSchema = z.discriminatedUnion("blockType", [
	FlatBlockSchema,
	SectionedBlockSchema,
]);
