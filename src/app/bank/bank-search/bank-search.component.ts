import { Component, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { BankService } from './../bank.service';
import { Bank } from './../bank';
import { MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material';

@Component({
  selector: 'app-bank-search',
  templateUrl: './bank-search.component.html',
  styleUrls: ['./bank-search.component.scss']
})
export class BankSearchComponent implements OnInit {

  selectedBank: Bank;
  @Output() selected = new EventEmitter<Bank>()
  mControl = new FormControl();
  banks: Array<Bank>
  itemFilteredList: Observable<Bank[]>
  @ViewChild(MatAutocompleteTrigger, {static: false}) trigger;


  constructor(private bankService: BankService,) { }

  ngOnInit() {
    this.bankService.getBanks().subscribe(banks => this.banks = banks)
    this.itemFilteredList = this.mControl.valueChanges.pipe(
    startWith(''),
    map((filterStr: string | null) => {
      if(filterStr){
        if(typeof filterStr==="string")
         return this._filter(filterStr, this.banks)
      }else{
        return this.banks
      }
    }))
  }

  onFocus(){
    this.trigger._onChange(""); 
    this.trigger.openPanel();
  }

  _filter(value:string, list: Array<any>): Array<any>{
    const filterValue = value.toLowerCase();
    return list.filter(option => 
    	option.name.toLowerCase().includes(filterValue)
    	|| option.ifsc.toLowerCase().includes(filterValue));
  } 

  displayFn(item: any): string | undefined{
    return item?item.name:undefined
  }

  itemSelected(event: MatAutocompleteSelectedEvent): void {
    this.selectedBank = event.option.value;
    this.selected.emit(event.option.value);
  }

}
