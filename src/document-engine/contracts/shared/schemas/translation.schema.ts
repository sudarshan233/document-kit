import z from "zod";

const LocaleLabelsSchema = z.record(z.string(), z.string());

export const BlockTranslationMapSchema = z
	.object({
		de: LocaleLabelsSchema.optional(),
		es: LocaleLabelsSchema.optional(),
		fr: LocaleLabelsSchema.optional(),
		pl: LocaleLabelsSchema.optional(),
		pt: LocaleLabelsSchema.optional(),
		cns: LocaleLabelsSchema.optional(),
		cnt: LocaleLabelsSchema.optional(),
	})
	.strict()
	.optional();
