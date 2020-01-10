import { Component, OnInit, Output, Input, EventEmitter, ViewChild, SimpleChange } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { PaymentTerm } from './../payment-term';
import { AccountsService } from './../../accounts.service';
import { MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material';


@Component({
  selector: 'app-payment-terms-search',
  templateUrl: './payment-terms-search.component.html',
  styleUrls: ['./payment-terms-search.component.scss']
})
export class PaymentTermsSearchComponent implements OnInit {

  @Input() disabled: boolean = false;
  @Input() selectedPaymentTerm?: PaymentTerm;
  @Input() paymentTermId?: string;
  @Output() selected = new EventEmitter<PaymentTerm>()
  mControl = new FormControl();
  paymentTerms: Array<PaymentTerm>
  itemFilteredList: Observable<PaymentTerm[]>
  @ViewChild(MatAutocompleteTrigger, {static: false}) trigger;


  constructor(private accountService: AccountsService) { }

  ngOnInit() {
    this.accountService.getPaymentTerms().subscribe(
      (paymentTerms) => {
        this.paymentTerms = paymentTerms
        if(this.paymentTermId){
        this.accountService.getPaymentTerms({id: this.paymentTermId})
          .subscribe((res)=>{
            this.selectedPaymentTerm = res[0];
            this.mControl.setValue(this.selectedPaymentTerm);
          });
        }
      });

    this.itemFilteredList = this.mControl.valueChanges.pipe(
    startWith(''),
    map((filterStr: string | null) => {
      if(filterStr){
        if(typeof filterStr==="string")
         return this._filter(filterStr, this.paymentTerms)
      }else{
        return this.paymentTerms
      }
    }))
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}){
    let log: string[] = [];
    for (let propName in changes) {
      let changedProp = changes[propName];
      if(propName==="selectedPaymentTerm" && changedProp.currentValue!==undefined){
        this.mControl.setValue(this.selectedPaymentTerm);
      }
      if(propName==="selectedPaymentTermId" && changedProp.currentValue!==undefined){
        this.accountService.getPaymentTerms({id: this.paymentTermId}).subscribe(res=>{
          this.selectedPaymentTerm = res[0];
          this.mControl.setValue(this.selectedPaymentTerm);
        });
      }
    }
  }

  onFocus(){
    this.trigger._onChange(""); 
    this.trigger.openPanel();
  }

  _filter(value:string, list: Array<any>): Array<any>{
    const filterValue = value.toLowerCase();
    return list.filter(option => option.name.toLowerCase().includes(filterValue));
  } 

  displayFn(item: any): string | undefined{
    return item?item.name:undefined
  }

  itemSelected(event: MatAutocompleteSelectedEvent): void {
    this.selectedPaymentTerm = event.option.value;
    this.selected.emit(event.option.value);
  }

  clearSelection(){
    this.selectedPaymentTerm = undefined;
    this.mControl.setValue(null);
    this.selected.emit(this.selectedPaymentTerm);
  }
}
