import type {
	FieldStyleConfig,
	SectionStyleConfig,
} from "./styles.interface.js";

export interface FieldConfig {
	fieldKey: string;
	visible: boolean;
	order: number;
	styles?: FieldStyleConfig;
}

export interface SectionConfig {
	sectionId: string;
	visible: boolean;
	order: number;
	fields: FieldConfig[];
	styles?: SectionStyleConfig;
}
