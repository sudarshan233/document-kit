export interface PdfSettings {
	showFooter?: boolean;
	showTncSeparate?: boolean;
}

export interface TextTheme {
	mainHeader?: string;
	tableHeader?: string;
	sectionHeader?: string;
	meta?: string;
}

export interface BackgroundTheme {
	primary: string;
	secondary?: string;
	mainHeader?: string;
	tableHeader?: string;
	sectionHeader?: string;
	meta?: string;
}

export interface PdfTheme {
	backgroundColor: BackgroundTheme;
	textColor: TextTheme;
}
