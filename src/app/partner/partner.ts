import { Address } from './../shared/components/address/address';

export class Partner{
	id: string;
	name: string;	
	partnerType: string;
	companyId: string;
	displayName: string;
	commercialCompanyName: string;
	imageUrl:string;

	website: string;
	creation_date: string;
	active: boolean;
	isSupplier: boolean;
	isCustomer: boolean;
	email: string;
	language: string;
	fax: string;
	phone: string;
	mobile: string;
	createdBy: string;
	creditLimit: number;
	userId: string;
	notifyEmail: string;
	notifySms: string;
	debitLimit: number;
	designation: string;
	employee: string;
	parentId: string;
	tags: string;
	internalNotes: string;
	salesPaymentTermId: string;
	purchasePaymentTermId: string;

	street1: string;
	street2: string;
	city: string;
	state: string;
	country: string;
	stateCode: string;
	countryCode: string;
	pincode: string;

	constructor(){
		this.partnerType = "company";
	}
}