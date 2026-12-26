import z from "zod";

export const QuoteMetaLocationSchema = z
	.object({
		type: z.string().nullable().optional(),
		code: z.string().nullable().optional(),
		unLocCode: z.string().nullable().optional(),
		name: z.string().nullable().optional(),
		city: z.string().nullable().optional(),
		country: z.string().nullable().optional(),
		countryCode: z.string().nullable().optional(),
		placeType: z.string().nullable().optional(),
		globalPortCode: z.string().nullable().optional(),
		pincodeUi: z.string().nullable().optional(),
		pincode: z.string().nullable().optional(),
		location: z.string().nullable().optional(),
		locationAlias: z.array(z.string()).nullable().optional(),
	})
	.passthrough();

export const QuoteCargoTypeSchema = z
	.object({
		name: z.string().nullable().optional(),
		code: z.string().nullable().optional(),
	})
	.passthrough();

export const QuoteIncotermSchema = z
	.object({
		name: z.string().nullable().optional(),
		code: z.string().nullable().optional(),
		direction: z.string().nullable().optional(),
	})
	.passthrough();

export const QuoteStreetAddressSchema = z
	.object({
		streetAddress: z.string().nullable().optional(),
		city: z.string().nullable().optional(),
		country: z.string().nullable().optional(),
		postalCode: z.string().nullable().optional(),
		countryCode: z.string().nullable().optional(),
		state: z.string().nullable().optional(),
	})
	.passthrough();

export const QuoteCustomAddressPartySchema = z
	.object({
		companyName: z.string().nullable().optional(),
		address: QuoteStreetAddressSchema.nullable().optional(),
		streetAddress: z.string().nullable().optional(),
		city: z.string().nullable().optional(),
		country: z.string().nullable().optional(),
		postalCode: z.string().nullable().optional(),
	})
	.passthrough();

export const QuoteCustomAddressSchema = z
	.object({
		pickup: QuoteCustomAddressPartySchema.nullable().optional(),
		delivery: QuoteCustomAddressPartySchema.nullable().optional(),
	})
	.passthrough();

export const QuoteBasisItemSchema = z
	.object({
		pricingModel: z.string().nullable().optional(),
		title: z.string().nullable().optional(),
		isEquipmentBased: z.boolean().nullable().optional(),
		code: z.string().nullable().optional(),
		name: z.string().nullable().optional(),
	})
	.strict();

export const QuoteCargoContainerSchema = z
	.object({
		label: z.string().nullable().optional(),
		code: z.string().nullable().optional(),
		weightUnit: z.string().nullable().optional(),
		weightQuantity: z.union([z.string(), z.number()]).nullable().optional(),
		quantity: z.union([z.string(), z.number()]).nullable().optional(),
		active: z.boolean().nullable().optional(),
	})
	.strict();

export const QuoteCargoUnitSchema = z
	.object({
		length: z.union([z.string(), z.number()]).nullable().optional(),
		width: z.union([z.string(), z.number()]).nullable().optional(),
		height: z.union([z.string(), z.number()]).nullable().optional(),
		weight: z.union([z.string(), z.number()]).nullable().optional(),
		quantity: z.union([z.string(), z.number()]).nullable().optional(),
		measurementUnit: z.string().nullable().optional(),
		weightUnit: z.string().nullable().optional(),
	})
	.strict();

export const QuoteLoadSchema = z
	.object({
		cargoContainers: z.array(QuoteCargoContainerSchema).nullable().optional(),
		cargoUnits: z.array(QuoteCargoUnitSchema).nullable().optional(),
		meta: z.record(z.string(), z.unknown()).nullable().optional(),
		documentsQuantity: z.record(z.string(), z.unknown()).nullable().optional(),
	})
	.strict();

export const QuoteScheduleLocationSchema = z
	.object({
		unLocCode: z.string().nullable().optional(),
		departure: z.string().nullable().optional(),
		arrival: z.string().nullable().optional(),
		geo: z
			.union([z.array(z.number()), z.null()])
			.nullable()
			.optional(),
	})
	.passthrough();

export const QuoteScheduleVesselSchema = z
	.object({
		name: z.string().nullable().optional(),
	})
	.passthrough();

export const QuoteScheduleTransportSchema = z
	.object({
		vessel: QuoteScheduleVesselSchema.nullable().optional(),
		voyageNumber: z.string().nullable().optional(),
	})
	.passthrough();

export const QuoteScheduleDetailSchema = z
	.object({
		transport: QuoteScheduleTransportSchema.nullable().optional(),
	})
	.passthrough();

export const QuoteSelectedScheduleSchema = z
	.object({
		fromLocation: QuoteScheduleLocationSchema.nullable().optional(),
		toLocation: QuoteScheduleLocationSchema.nullable().optional(),
		viaPort: z.string().nullable().optional(),
		transitTime: z.union([z.string(), z.number()]).nullable().optional(),
		isSelected: z.boolean().nullable().optional(),
		isPrimarySelection: z.boolean().nullable().optional(),
		scheduleDetails: z.array(QuoteScheduleDetailSchema).nullable().optional(),
		original: z.unknown().nullable().optional(),
	})
	.passthrough();
export const QuoteRateServiceMetaSchema = z
	.object({
		serviceMode: z.string().nullable().optional(),
		haulageMode: z.string().nullable().optional(),
		includeNearby: z.boolean().nullable().optional(),
		excludeAlias: z.boolean().nullable().optional(),
		includeLocalCharges: z.boolean().nullable().optional(),
		haulageOnly: z.boolean().nullable().optional(),
		includeCarrierSD: z.boolean().nullable().optional(),
	})
	.passthrough();

export const QuoteRateMetaServiceProviderSchema = z
	.object({
		id: z.string().nullable().optional(),
		code: z.string().nullable().optional(),
		name: z.string().nullable().optional(),
		type: z.string().nullable().optional(),
	})
	.passthrough();

export const QuoteRateMetaTermsSchema = z
	.object({
		url: z.string().nullable().optional(),
		data: z.unknown().nullable().optional(),
	})
	.passthrough();

export const QuoteRateMetaSchema = z
	.object({
		origins: z.array(QuoteMetaLocationSchema).nullable().optional(),
		destinations: z.array(QuoteMetaLocationSchema).nullable().optional(),
		selectedSchedules: z
			.array(QuoteSelectedScheduleSchema)
			.nullable()
			.optional(),
		transitTime: z.union([z.string(), z.number()]).nullable().optional(),
		metaOrigin: QuoteRateServiceMetaSchema.nullable().optional(),
		metaDestination: QuoteRateServiceMetaSchema.nullable().optional(),
		serviceProvider: QuoteRateMetaServiceProviderSchema.nullable().optional(),
		serviceProviderPickup:
			QuoteRateMetaServiceProviderSchema.nullable().optional(),
		serviceProviderDelivery:
			QuoteRateMetaServiceProviderSchema.nullable().optional(),
		serviceProviderIHO:
			QuoteRateMetaServiceProviderSchema.nullable().optional(),
		serviceProviderIHD:
			QuoteRateMetaServiceProviderSchema.nullable().optional(),
		agent: QuoteRateMetaServiceProviderSchema.nullable().optional(),
		namedAccount: z.unknown().nullable().optional(),
		tariffDetails: z.unknown().nullable().optional(),
		amendmentDetails: z.unknown().nullable().optional(),
		incoterm: QuoteIncotermSchema.nullable().optional(),
		co2e: z.unknown().nullable().optional(),
		searchedLoads: z.unknown().nullable().optional(),
		dndConditions: z.array(z.unknown()).nullable().optional(),
		haulageModeOrigin: z.string().nullable().optional(),
		haulageModeDestination: z.string().nullable().optional(),
		validFrom: z.string().nullable().optional(),
		validTo: z.string().nullable().optional(),
		termsAndCondition: QuoteRateMetaTermsSchema.nullable().optional(),
		remarks: z.string().nullable().optional(),
		inclusionRemarks: z.string().nullable().optional(),
	})
	.passthrough();

export const QuoteRateOptionSchema = z
	.object({
		_id: z.string().nullable().optional(),
		meta: QuoteRateMetaSchema.nullable().optional(),
		pricingLevels: z
			.array(z.record(z.string(), z.unknown()))
			.nullish()
			.default([]),
		source: z.string().nullable().optional(),
		partnersIntegrations: z.unknown().nullable().optional(),
	})
	.strict();

export const QuoteCustomerCompanySchema = z
	.object({
		companyName: z.string().nullable().optional(),
		companyAddress: z.string().nullable().optional(),
	})
	.strict();

export const QuoteContactDetailsSchema = z
	.object({
		userFirstName: z.string().nullable().optional(),
		userLastName: z.string().nullable().optional(),
		email: z.string().nullable().optional(),
		userMobile: z.string().nullable().optional(),
		userMobileCode: z.string().nullable().optional(),
		numberFormat: z.string().nullable().optional(),
		precisionDecimals: z.number().nullable().optional(),
	})
	.strict();

export const QuoteCustomerDetailsSchema = z
	.object({
		company: QuoteCustomerCompanySchema.nullable().optional(),
		contactDetails: QuoteContactDetailsSchema.nullable().optional(),
	})
	.strict();

export const QuoteCreatedByUserSchema = z
	.object({
		userFirstName: z.string().nullable().optional(),
		userLastName: z.string().nullable().optional(),
		email: z.string().nullable().optional(),
		userMobile: z.string().nullable().optional(),
		userMobileCode: z.string().nullable().optional(),
		numberFormat: z.string().nullable().optional(),
		precisionDecimals: z.number().nullable().optional(),
	})
	.strict();

export const QuoteDomainSubscriberCompanySchema = z
	.object({
		companyAddress: z.string().nullable().optional(),
		companyEmail: z.string().nullable().optional(),
		companyLogo: z.string().nullable().optional(),
		companyName: z.string().nullable().optional(),
		companyWebsite: z.string().nullable().optional(),
		companyPhoneNumber: z.string().nullable().optional(),
		companyPhoneCode: z.string().nullable().optional(),
	})
	.strict();

export const QuoteUserDetailsSchema = z
	.object({
		domainSubscriberCompany:
			QuoteDomainSubscriberCompanySchema.nullable().optional(),
		createdBy: QuoteCreatedByUserSchema.nullable().optional(),
	})
	.strict();

export const QuoteCustomFieldSchema = z
	.object({
		labelName: z.string().nullable().optional(),
		selectedValue: z.string().nullable().optional(),
		uiLocation: z.string().nullable().optional(),
		keyName: z.string().nullable().optional(),
		mode: z.string().nullable().optional(),
		legCode: z.string().nullable().optional(),
		mobileLocation: z.string().nullable().optional(),
		id: z.number().nullable().optional(),
		isUserInput: z.boolean().nullable().optional(),
		isFromMaster: z.boolean().nullable().optional(),
	})
	.strict();

export const QuoteCurrencyConversionDefaultSchema = z
	.object({
		searchCurrency: z.string().nullable().optional(),
		markedUpRoeData: z.record(z.string(), z.number()).nullable().optional(),
	})
	.strict();

export const QuoteCurrencyConversionRatesSchema = z
	.object({
		default: QuoteCurrencyConversionDefaultSchema.nullish().optional(),
	})
	.strict();

const QuoteLegWiseValueSchema = z
	.object({
		name: z.string().nullable().optional(),
		value: z.string(),
		isSelected: z.boolean(),
	})
	.strict();

const QuoteLegWiseConfigSchema = z
	.object({
		key: z.string(),
		label: z.string().nullable().optional(),
		values: z.array(QuoteLegWiseValueSchema),
	})
	.strict();

const quoteSharedOutputConfigShape = {
	showChargesWithZeroAmount: z.boolean().nullable().optional(),
	showDecimalRounding: z.boolean().nullable().optional(),
	maskCarriers: z.boolean().nullable().optional(),
	hideCargoType: z.boolean().nullable().optional(),
	hideCommodities: z.boolean().nullable().optional(),
	language: z.string().nullable().optional(),
	outputFormatId: z.string().nullable().optional(),
	showHaulageMode: z.boolean().nullable().optional(),
	showContainerDepot: z.boolean().nullable().optional(),
	showCityName: z.boolean().nullable().optional(),
	notGroupResultsByCarrier: z.boolean().nullable().optional(),
	greetingMessage: z.string().nullable().optional(),
	showTNCSeparate: z.boolean().nullable().optional(),
	showSchedules: z.boolean().nullable().optional(),
	showSelectedSchedule: z.boolean().nullable().optional(),
	showCargoDetails: z.boolean().nullable().optional(),
	showChargeRemarksInclusions: z.boolean().nullable().optional(),
	showTariff: z.boolean().nullable().optional(),
	showRateOfExchange: z.boolean().nullable().optional(),
	showRateCardValidity: z.boolean().nullable().optional(),
	showServiceType: z.boolean().nullable().optional(),
	showDemurrageDetention: z.boolean().nullable().optional(),
	showConditionalCharges: z.boolean().nullable().optional(),
	showValueAddedServices: z.boolean().nullable().optional(),
	selectedFreightRounding: z.string().nullable().optional(),
	showCompanyName: z.boolean().nullable().optional(),
	showCompanyAddress: z.boolean().nullable().optional(),
	showCompanyEmail: z.boolean().nullable().optional(),
	showCompanyWeb: z.boolean().nullable().optional(),
	showQuotePreparedBy: z.boolean().nullable().optional(),
	legWiseConfigs: z.array(QuoteLegWiseConfigSchema).nullable().optional(),
} as const;

export const QuoteFclOutputConfigSchema = z
	.object(quoteSharedOutputConfigShape)
	.strict();
export const QuoteLclOutputConfigSchema = QuoteFclOutputConfigSchema.extend({
	hideUnitPriceColumn: z.boolean().nullable().optional(),
}).strict();

export const QuoteOutputConfigSchema = z.union([
	QuoteLclOutputConfigSchema,
	QuoteFclOutputConfigSchema,
]);

export const QuoteDomainConfigSchema = z
	.object({
		carrierMaskTextV1: z.string().nullable().optional(),
		carrierMaskTextV2: z
			.record(
				z.string(),
				z.object({
					name: z.string().nullable().optional(),
					logo: z.string().nullable().optional(),
				}),
			)
			.nullable()
			.optional(),
		tncHeader: z.string().nullable().optional(),
	})
	.strict();

export const QuoteDetailSchema = z.object({
	mode: z.string(),
	currency: z.string().optional(),
	quoteNumber: z.string().optional(),
	quoteReference: z.string().nullable().optional(),
	createdAt: z.string().nullable().optional(),
	startDate: z.string().nullable().optional(),
	expiryDate: z.string().nullable().optional(),
	origins: z.array(QuoteMetaLocationSchema).nullish().optional(),
	destinations: z.array(QuoteMetaLocationSchema).nullish().optional(),
	commodities: z.array(z.string().nullable()).nullish().optional(),
	cargoType: QuoteCargoTypeSchema.nullable().optional(),
	incoterm: QuoteIncotermSchema.nullable().optional(),
	customAddresses: z.array(QuoteCustomAddressSchema).nullish().optional(),
	basisList: z.array(QuoteBasisItemSchema).nullish().default([]),
	load: QuoteLoadSchema.nullish().default({}),
	rateOptions: z.array(QuoteRateOptionSchema).nullish().default([]),
	customerDetails: QuoteCustomerDetailsSchema.nullish().optional(),
	userDetails: QuoteUserDetailsSchema.nullish().optional(),
	commonCharge: z.unknown().nullable().optional(),
	customFields: z.array(QuoteCustomFieldSchema).nullish().optional(),
	currencyConversionRates:
		QuoteCurrencyConversionRatesSchema.nullish().optional(),
	termsAndCondition: z.string().nullable().optional(),
	outputConfig: QuoteOutputConfigSchema.nullable().optional(),
	domainConfig: QuoteDomainConfigSchema.nullable().optional(),
});
