import { Component, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { TaxService } from './../tax.service';
import { Tax } from './../tax';
import { MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material';
import { AccountsService } from '../../accounts.service';
import { NotifierService } from 'angular-notifier';
import { Location } from '@angular/common';


@Component({
  selector: 'app-create-tax',
  templateUrl: './create-tax.component.html',
  styleUrls: ['./create-tax.component.scss']
})
export class CreateTaxComponent implements OnInit {

  taxForm: FormGroup;
  taxExtraInfoForm: FormGroup;
  tax: Tax = new Tax();

  	constructor(
  		private accountsService: AccountsService,
      private formBuilder: FormBuilder,
      private route: ActivatedRoute,
      private notifier: NotifierService,
      private location: Location
  	) {
      this.taxForm = formBuilder.group({
        name: ['', [Validators.required]],
        scope: ['None'],
        computation: ['pricePercentage'],
        value: [''],
        invoiceLabel: [],
        taxGroup: [],
        includedInPrice: [],
        affectSubsequentTaxBase:[],
        taxAdjustment: []
      });
    }

	ngOnInit() {
    var id = this.route.snapshot.paramMap.get("id");
    if (id) { 
      this.accountsService.getTaxes({id: id}).subscribe((res)=>{
        this.tax = res[0];
        this.setForm();
      });
    } 
	}

  setForm(){
    this.taxForm.get("name").setValue(this.tax.name);  
    this.taxForm.get("computation").setValue(this.tax.computation);
    this.taxForm.get("value").setValue(this.tax.value);
    this.taxForm.get("invoiceLabel").setValue(this.tax.labelOnInvoices);
  }

  saveTax(){
    this.tax.name = this.taxForm.get("name").value;
    this.tax.computation = this.taxForm.get("computation").value;
    this.tax.scope = this.taxForm.get("scope").value;
    this.tax.labelOnInvoices = this.taxForm.get("invoiceLabel").value;
    this.tax.shortName = this.taxForm.get("name").value;
    this.tax.value = this.taxForm.get("value").value;
    
    if(!this.tax.id){
      this.accountsService.addTax(this.tax).subscribe((res)=>{
        this.tax=res;
        this.notifier.notify("success", `${this.tax.name} tax created successfully`);
      });  
    }else{
      this.accountsService.updateTax(this.tax).subscribe((res)=>{
        this.tax=res;
        this.notifier.notify("success", `${this.tax.name} tax updated successfully`);
        this.location.back();
      });  
    }
  }

  updateTags(event){
    this.tax.tags = event; 
  }

  taxAccountSelected(event){
    this.tax.taxAccount = event;
    this.tax.taxAccountRefund = this.tax.taxAccount;
  }

  refundTaxAccountSelected(event){
    this.tax.taxAccountRefund = event;
  }

  taxGroupSelected(event){
    this.tax.taxGroup = event;
  }  

  discard(){
    this.location.back();
  }
}
