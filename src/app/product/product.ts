import { TaxAccount } from "../accounts/tax/tax-account";
import { Tax } from "../accounts/tax/tax";

export class Product{

	id: string;

	name: string;
	description: string;
	isSaleable: boolean;
	isPurchased: boolean;
	isActive: boolean;

	productType: string;
	internalReference: string;
	internalNotes: string;
	invoicingPolicy: string;
	barcode: string;
	salePrice: number;
	costPrice: number;
	
	incomeTaxAccount: TaxAccount;
	expenseTaxAccount: TaxAccount;
	customerTaxes: Array<Tax>;
	vendorTaxes: Array<Tax>;

	taxonomy: Array<String>;
}