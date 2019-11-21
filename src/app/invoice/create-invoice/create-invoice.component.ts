import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InvoiceService } from '../invoice.service';
import { NotifierService } from 'angular-notifier';
import { Invoice } from '../invoice';


@Component({
  selector: 'app-create-invoice',
  templateUrl: './create-invoice.component.html',
  styleUrls: ['./create-invoice.component.scss']
})
export class CreateInvoiceComponent implements OnInit {

  invoice: Invoice=new Invoice();
  draftInvoiceFormGroup: FormGroup;

  constructor(
    private fb: FormBuilder,
    private invoiceService: InvoiceService,
    private notifierService: NotifierService
  ) {
    this.draftInvoiceFormGroup = this.fb.group({
      invoiceDate: [(new Date()).toISOString(), [Validators.required]],
      termsAndConditions:['']
    });
  }

  ngOnInit() {
  }

  salesPersonSelected(event){
    this.invoice.salesPerson = event;
  }

  salesTeamSelected(event){
    this.invoice.salesTeam = event;
  }

  finalAmountModified($event){
    this.invoice.totalAmount = $event.totalAmount;
    this.invoice.tax = $event.totalTax;
    this.invoice.amountWithoutTax = $event.amountWithoutTax;
  }
}
