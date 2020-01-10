export class RefundInvoice{
    type: string;
    description: string;
    refundDate: Date;

    constructor(){
        this.type = 'refundDraft';
        this.refundDate = new Date();
    }
}