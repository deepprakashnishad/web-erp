import { Component, OnInit, Input, Output, EventEmitter, ViewChild, OnChanges, SimpleChange } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog, MatAutocompleteTrigger, MatAutocompleteSelectedEvent, MatDialogRef } from '@angular/material';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { CreateTaxAccountComponent } from './../create-tax-account/create-tax-account.component';
import { TaxAccount } from '../tax-account';
import { AccountsService } from '../../accounts.service';

@Component({
  selector: 'app-search-tax-account',
  templateUrl: './search-tax-account.component.html',
  styleUrls: ['./search-tax-account.component.scss']
})
export class SearchTaxAccountComponent implements OnInit, OnChanges {

  @Input() disabled: boolean = false;
  @Input() placeholder?: string = "Select Tax Account";
  @Input() selectedTaxAccount?: TaxAccount;
  @Input() selectedTaxAccountId?: string;
  @Output() selected = new EventEmitter<TaxAccount>()
  public mControl = new FormControl();
  itemFilteredList: Observable<TaxAccount[]>
  @ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
  dialogRef: MatDialogRef<CreateTaxAccountComponent>;

  taxAccountList: Array<TaxAccount> = [];

  constructor(
    private dialog: MatDialog,
    private accountService: AccountsService
  ) { }

  ngOnInit() {
    this.accountService.getTaxAccounts().subscribe((res)=>{
      this.taxAccountList = res;
    });

    this.itemFilteredList = this.mControl.valueChanges.pipe(
    startWith(''),
    map((filterStr: string | null) => {
      if(filterStr){
        if(typeof filterStr==="string")
          return this._filter(filterStr, this.taxAccountList)
      }else{
        return this.taxAccountList
      }
    }));
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}){
    let log: string[] = [];
    for (let propName in changes) {
      let changedProp = changes[propName];
      if(propName==="selectedTaxAccount" && changedProp.currentValue!==undefined){
        this.mControl.setValue(this.selectedTaxAccount);
      }
      if(propName==="selectedTaxAccountId" && changedProp.currentValue!==undefined){
        this.accountService.getTaxAccounts({id: this.selectedTaxAccountId}).subscribe(res=>{
          this.selectedTaxAccount = res[0];
          this.mControl.setValue(this.selectedTaxAccount);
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
    return list.filter(option => 
    	option.name.toLowerCase().includes(filterValue)
    	|| option.code.toLowerCase().includes(filterValue));
  } 

  displayFn(item: any): string | undefined{
    return item?item.name:undefined
  }

  itemSelected(event: MatAutocompleteSelectedEvent): void {
    this.selectedTaxAccount = event.option.value;
    this.selected.emit(event.option.value);
  }

  openCreateEditTaxAccountDialog(){
    var data = {};

    if(this.selectedTaxAccount){
      data['taxAccount'] = this.selectedTaxAccount;
      data['title'] = `Edit Tax Account ${this.selectedTaxAccount.name}`;
    }
    this.dialogRef = this.dialog.open(CreateTaxAccountComponent, {
      width: '1000px',
      height: '600px',
      data: data
    });

    this.dialogRef.afterClosed().subscribe((result: TaxAccount)=>{
      if(result){
        this.taxAccountList.push(result);
        this.selectedTaxAccount = result;
      }
    });
  }

  clearSelection(){
    this.selected.emit(undefined);
    this.selectedTaxAccount = undefined;
    this.mControl.setValue(null);
  }
}
