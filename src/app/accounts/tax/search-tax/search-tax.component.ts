import { Component, OnInit, Input, Output, EventEmitter, ViewChild, OnChanges, SimpleChange } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog, MatAutocompleteTrigger, MatAutocompleteSelectedEvent, MatDialogRef } from '@angular/material';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { CreateTaxComponent } from './../create-tax/create-tax.component';
import { Tax } from '../tax';
import { AccountsService } from '../../accounts.service';

@Component({
  selector: 'app-search-tax',
  templateUrl: './search-tax.component.html',
  styleUrls: ['./search-tax.component.scss']
})
export class SearchTaxComponent implements OnInit, OnChanges {

  @Input() placeholder?: string = "Select Tax Account";
  @Input() selectedTax?: Tax;
  @Input() selectedTaxId?: string;
  @Output() selected = new EventEmitter<Tax>()
  public mControl = new FormControl();
  itemFilteredList: Observable<Tax[]>
  @ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
  dialogRef: MatDialogRef<CreateTaxComponent>;

  taxList: Array<Tax> = [];

  constructor(
    private dialog: MatDialog,
    private accountService: AccountsService
  ) { }

  ngOnInit() {
    this.accountService.getTaxes().subscribe((res)=>{
      this.taxList = res;
    });

    this.itemFilteredList = this.mControl.valueChanges.pipe(
    startWith(''),
    map((filterStr: string | null) => {
      if(filterStr){
        if(typeof filterStr==="string")
          return this._filter(filterStr, this.taxList)
      }else{
        return this.taxList
      }
    }));
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}){
    let log: string[] = [];
    for (let propName in changes) {
      let changedProp = changes[propName];
      if(propName==="selectedTax" && changedProp.currentValue!==undefined){
        this.mControl.setValue(this.selectedTax);
      }
      if(propName==="selectedTaxId" && changedProp.currentValue!==undefined){
        this.accountService.getTaxes({id: this.selectedTaxId}).subscribe(res=>{
          this.selectedTax = res[0];
          this.mControl.setValue(this.selectedTax);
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
    this.selectedTax = event.option.value;
    this.selected.emit(event.option.value);
  }

  openCreateEditTaxDialog(){
    var data = {};

    if(this.selectedTax){
      data['tax'] = this.selectedTax;
      data['title'] = `Edit Tax Account ${this.selectedTax.name}`;
    }
    this.dialogRef = this.dialog.open(CreateTaxComponent, {
      width: '1000px',
      height: '600px',
      data: data
    });

    this.dialogRef.afterClosed().subscribe((result: Tax)=>{
      if(result){
        this.taxList.push(result);
        this.selectedTax = result;
      }
    });
  }
}
