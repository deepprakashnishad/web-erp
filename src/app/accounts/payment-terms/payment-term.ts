import { PaymentTermLine } from './payment-term-line';

export class PaymentTerm{
	id: string;
	name: string;
	description: string;
	active: boolean;
	terms: Array<PaymentTermLine>;
	createdAt: string;
	createdBy: string;
}