import { Component, OnInit, Input, Output, EventEmitter, ViewChild, OnChanges, SimpleChange } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog, MatAutocompleteTrigger, MatAutocompleteSelectedEvent, MatDialogRef } from '@angular/material';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { CreateTaxGroupComponent } from './../create-tax-group/create-tax-group.component';
import { TaxGroup } from '../tax-group';
import { AccountsService } from '../../accounts.service';

@Component({
  selector: 'app-search-tax-group',
  templateUrl: './search-tax-group.component.html',
  styleUrls: ['./search-tax-group.component.scss']
})
export class SearchTaxGroupComponent implements OnInit, OnChanges {

  @Input() placeholder?: string = "Select Tax Group";
  @Input() selectedTaxGroup?: TaxGroup;
  @Output() selected = new EventEmitter<TaxGroup>();
  public mControl = new FormControl();
  itemFilteredList: Observable<TaxGroup[]>
  @ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
  dialogRef: MatDialogRef<CreateTaxGroupComponent>;

  TaxGroupList: Array<TaxGroup> = [];

  constructor(
    private dialog: MatDialog,
    private accountService: AccountsService    
  ) { }

  ngOnInit() {
    this.accountService.getTaxGroups().subscribe((res)=>{
      this.TaxGroupList = res;
    });

    this.itemFilteredList = this.mControl.valueChanges.pipe(
    startWith(''),
    map((filterStr: string | null) => {
      if(filterStr){
        if(typeof filterStr==="string")
          return this._filter(filterStr, this.TaxGroupList)
      }else{
        return this.TaxGroupList
      }
    }));
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}){
    let log: string[] = [];
    for (let propName in changes) {
      let changedProp = changes[propName];
      if(propName==="selectedTaxGroup" && changedProp.currentValue!==undefined){
        this.mControl.setValue(this.selectedTaxGroup);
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
    	option.name.toLowerCase().includes(filterValue));
  } 

  displayFn(item: any): string | undefined{
    return item?item.name:undefined
  }

  itemSelected(event: MatAutocompleteSelectedEvent): void {
    this.selectedTaxGroup = event.option.value;
    this.selected.emit(event.option.value);
  }

  openCreateEditTaxGroupDialog(){
    this.dialogRef = this.dialog.open(CreateTaxGroupComponent, {
      width: '1000px',
      height: '300px',
      data: {selectedtaxGroup: this.selectedTaxGroup}
    });

    this.dialogRef.afterClosed().subscribe((result: TaxGroup)=>{
      if(result && this.selectedTaxGroup){
        this.TaxGroupList.push(result);
        this.selectedTaxGroup = result;
        this.selected.emit(this.selectedTaxGroup);
      }else if(result && !this.selectedTaxGroup){
        this.selectedTaxGroup = result;
        this.selected.emit(this.selectedTaxGroup);
      }
    });
  }
}
