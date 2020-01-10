import { TaxAccount } from "./tax-account";
import { TaxGroup } from "./tax-group";

export class Tax{
    id: string;
    name: string;
    scope: string;
    shortName: string;
    computation: string;
    value: number;
    taxAccount: TaxAccount;
    taxAccountRefund: TaxAccount;
    labelOnInvoices: string;
    tags: string[];
    taxGroup: TaxGroup;
    includedInPrice: boolean;
    affectBaseOfSubsequentTax: boolean;
    taxAdjustment: boolean;

    constructor(){
        this.computation = "";
        this.value = 0.0;
    }
}