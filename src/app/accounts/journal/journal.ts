export class Journal{
    id: string;
    name: string;
    type: string;
    shortCode: string;
    creditAccountId: string;
    debitAccountId: string;
    groupInvoiceLines: boolean;
    debitElectronic: boolean;
    debitManual: boolean;
    paymentMethodManual: boolean;
    profitAccountId: string;
    lossAccountId: string;

    constructor(){
        this.type = "";
    }
}