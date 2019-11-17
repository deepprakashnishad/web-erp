import { Tax } from "./tax";
import { logging } from "protractor";

export class TaxAccount{
    id: string;
    code: string;
    name: string;
    type: string;
    defaultTaxes: Array<Tax>;
    tags: Array<string>;
    allowReconciliation: boolean;
    deprecated: boolean;
    createdAt: number;
    createBy: string;
}