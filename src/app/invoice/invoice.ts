import { Partner } from "../partner/partner";
import { Person } from "../person/person";
import { InvoiceLine } from "./invoice-line";
import { Team } from "../person/team";
import { RefundInvoice } from "./refund-invoice";

export class Invoice{
    id: string;
    comment: string;
    dueDate: Date;
    createdAt: Date;
    dueAmount: number;
    totalAmount: number;
    amountWithoutTax: number;
    tax: number;
    totalAmountSigned: number;
    amountWithoutTaxSigned: number;
    partner: Partner;
    salesPerson: Person;
    salesTeam: Team;
    invoiceLines: Array<InvoiceLine>;
    termsAndConditions: string;
    fiscalPositionId: string;
    journalId: string;
    accountId: string;
    paymentTermId: string;
    invoiceDate: string;
    internalReference: string;
    status: string;
    type: string;
    invoiceFor: string;
    refund: RefundInvoice;

    constructor(){
        this.totalAmount = 0;
        this.amountWithoutTax= 0;
        this.tax = 0;
        this.invoiceLines = new Array<InvoiceLine>();
        this.status = "Draft";
        console.log("I am in constructor");
    }
}