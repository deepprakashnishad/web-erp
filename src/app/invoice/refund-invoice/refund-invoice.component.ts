import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { RefundInvoice } from '../refund-invoice';
import { InvoiceService } from '../invoice.service';
import { NotifierService } from 'angular-notifier';
import { Invoice } from '../invoice';

@Component({
  selector: 'app-refund-invoice',
  templateUrl: './refund-invoice.component.html',
  styleUrls: ['./refund-invoice.component.scss']
})
export class RefundInvoiceComponent implements OnInit {

  refundForm: FormGroup;
  refundInvoiceDetail: RefundInvoice = new RefundInvoice();
  refundInvoice: Invoice = new Invoice();

  constructor(
    private dialogRef: MatDialogRef<RefundInvoiceComponent>,
    private fb: FormBuilder,
    private invoiceService: InvoiceService,
    private notifier: NotifierService,
    @Inject(MAT_DIALOG_DATA) private data: any,
  ) { }

  ngOnInit() {
    this.refundForm = this.fb.group({
      type: ['refundDraft', [Validators.required]],
      description: ['', [Validators.required]],
      refundInvoiceDate: [(new Date()).toISOString(), [Validators.required]],
    });

    if(Object.keys(this.data).length>0){
      if(this.data.refundInvoice){
        this.refundInvoice = this.data.refundInvoice;
      }else{
        this.refundInvoice = this.data.invoice;
        delete this.refundInvoice.id;
        this.refundInvoice.amountWithoutTaxSigned = this.refundInvoice.amountWithoutTax * -1;
        this.refundInvoice.totalAmountSigned = this.refundInvoice.totalAmount * -1;
      }
      this.refundInvoice.type = "out_refund";
      if(!this.refundInvoice.refund){
        this.refundInvoice['refund'] = new RefundInvoice();
      }
    }
  }

  createRefund(){
    this.refundInvoice.refund.refundDate = this.refundForm.get('refundInvoiceDate').value;
    this.refundInvoice.refund.description = this.refundForm.get('description').value;
    this.invoiceService.addInvoice(this.refundInvoice).subscribe(res=>{
      this.refundInvoice = res;
      this.notifier.notify("success", "Refund invoice created successfully")
      this.dialogRef.close(this.refundInvoice);
    });
  }

  discard(){
    this.dialogRef.close();
  }
}
