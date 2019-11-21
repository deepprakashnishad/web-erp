import { Component, OnInit, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { InvoiceLine } from '../../invoice-line';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { Product } from 'src/app/product/product';
import { Tax } from 'src/app/accounts/tax/tax';

@Component({
  selector: 'app-create-invoice-line',
  templateUrl: './create-invoice-line.component.html',
  styleUrls: ['./create-invoice-line.component.scss']
})
export class CreateInvoiceLineComponent implements OnInit {

  invoiceLineForm: FormGroup;
  invoiceLine: InvoiceLine=new InvoiceLine();
  selectedProduct: Product;
  unitAmountAfterTax: number;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CreateInvoiceLineComponent>,
    @Inject(MAT_DIALOG_DATA) private data: InvoiceLine
  ) { }

  ngOnInit() {
    this.invoiceLineForm = this.fb.group({
      description: [''],
      unitPrice: ['', [Validators.required]],
      quantity: ['', [Validators.required]],
    });

    if(this.data){
      this.invoiceLine = this.data;
    }
  }

  discard(){
    this.dialogRef.close();
  }

  add(){
    this.dialogRef.close(this.invoiceLine);
  }

  mProductSelected(event){
    var product: Product = event;
    this.invoiceLine.productId = product.id;
    this.invoiceLine.description = product.description;
    this.invoiceLine.account = product.incomeTaxAccount;
    this.invoiceLine.unitPrice = product.salePrice;
    this.invoiceLine.productName = product.name;
    if(!this.invoiceLine.quantity || this.invoiceLine.quantity===0){
      this.invoiceLine.quantity = 1;
    }
    this.invoiceLine.taxes = product.customerTaxes;
    this.invoiceLine.amount = product.salePrice * this.invoiceLine.quantity;
    this.calculateTaxAndAmount();
  }

  calculateTaxAndAmount(){
    var baseAmount = this.invoiceLine.unitPrice;
    this.unitAmountAfterTax = this.invoiceLine.unitPrice;
    
    this.invoiceLine.taxes.forEach((tax:Tax)=>{
      var taxAmount:number = 0.0;
      if(tax.computation==="fixed"){
        taxAmount = tax.value;
      }else if(tax.computation==="pricePercentage"){
        taxAmount = tax.value*baseAmount/100;
      }else if(tax.computation==="pricePercentageTaxIncluded"){
        taxAmount = (baseAmount+tax.value*baseAmount/100)*tax.value/100;
      }else if(tax.computation==="groupOfTaxes"){

      }
      this.invoiceLine.totalTax += taxAmount;
      if(tax.includedInPrice){
        this.unitAmountAfterTax -= taxAmount;
      }
      if(tax.affectBaseOfSubsequentTax){
        if(!tax.includedInPrice){
          baseAmount = baseAmount + taxAmount;
        }else{
          baseAmount = baseAmount - taxAmount;
        }
      }
    });
    this.calculateAmount();
  }

  calculateAmount(){
    this.invoiceLine.amount = this.invoiceLine.quantity * this.unitAmountAfterTax;
  }
}
