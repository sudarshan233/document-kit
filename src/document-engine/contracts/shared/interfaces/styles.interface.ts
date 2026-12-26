export interface StyleProperties {
	backgroundColor?: string;
	backgroundOpacity?: string;
	borderColor?: string;
	borderWidth?: string;
	borderRadius?: string;
	fontFamily?: string;
	fontStyle?: string;
	color?: string;
	fontSize?: string;
	fontWeight?: string;
	paddingTop?: string;
	paddingBottom?: string;
	paddingLeft?: string;
	paddingRight?: string;
	borderTop?: string;
	borderBottom?: string;
	borderLeft?: string;
	borderRight?: string;
}

export interface FieldStyleConfig {
	labelStyles?: StyleProperties;
	valueStyles?: StyleProperties;
	textStyles?: StyleProperties;
}

export interface BlockStyleConfig extends StyleProperties {
	title?: StyleProperties;
	body?: StyleProperties;
}

export type SectionStyleConfig = BlockStyleConfig;
