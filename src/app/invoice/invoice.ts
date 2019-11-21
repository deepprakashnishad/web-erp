import { Partner } from "../partner/partner";
import { Person } from "../person/person";
import { InvoiceLine } from "./invoice-line";
import { Team } from "../person/team";

export class Invoice{
    id: string;
    comment: string;
    dueDate: Date;
    createdAt: Date;
    totalAmount: number;
    amountWithoutTax: number;
    tax: number;
    partner: Partner;
    salesPerson: Person;
    salesTeam: Team;
    invoiceLines: Array<InvoiceLine>;
    termsAndConditions: string;

    constructor(){
        this.createdAt = new Date();
        this.totalAmount = 0;
        this.amountWithoutTax= 0;
        this.tax = 0;
        this.invoiceLines = new Array<InvoiceLine>();
    }
}