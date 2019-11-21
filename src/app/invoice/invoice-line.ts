import { TaxAccount } from "../accounts/tax/tax-account";
import { Tax } from "../accounts/tax/tax";

 export class InvoiceLine{
    productId: string;
    productName: string;
    description: string;
    account: TaxAccount;
    quantity: number;
    unitPrice: number;
    taxes: Array<Tax>;
    amount: number;
    totalTax: number;

    constructor(){
       this.quantity = 1;
       this.unitPrice = 0;
       this.amount = 0;
       this.totalTax = 0;
    }
 }  