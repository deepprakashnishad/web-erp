import { Component, OnInit, Input, Output, EventEmitter, ViewChild, OnChanges, SimpleChange } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog, MatAutocompleteTrigger, MatAutocompleteSelectedEvent, MatDialogRef } from '@angular/material';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { AddEditCountryGroupComponent } from './../add-edit-country-group/add-edit-country-group.component';
import { CountryGroup } from '../country-group';
import { AddressService } from './../address.service';

@Component({
  selector: 'app-search-country-group',
  templateUrl: './search-country-group.component.html',
  styleUrls: ['./search-country-group.component.scss']
})
export class SearchCountryGroupComponent implements OnInit, OnChanges {

  @Input() placeholder?: string = "Select Country Group";
  @Input() selectedCountryGroup?: CountryGroup;
  @Input() selectedCountryGroupId?: string;
  @Output() selected = new EventEmitter<CountryGroup>()
  public mControl = new FormControl();
  itemFilteredList: Observable<CountryGroup[]>
  @ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
  dialogRef: MatDialogRef<AddEditCountryGroupComponent>;

  countrygroupList: Array<CountryGroup> = [];

  constructor(
    private dialog: MatDialog,
    private addresservice: AddressService
  ) { }

  ngOnInit() {
    this.addresservice.getCountryGroups({}).subscribe((res)=>{
      this.countrygroupList = res;
    });

    this.itemFilteredList = this.mControl.valueChanges.pipe(
    startWith(''),
    map((filterStr: string | null) => {
      if(filterStr){
        if(typeof filterStr==="string")
          return this._filter(filterStr, this.countrygroupList)
      }else{
        return this.countrygroupList
      }
    }));
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}){
    let log: string[] = [];
    for (let propName in changes) {
      let changedProp = changes[propName];
      if(propName==="selectedCountryGroup" && changedProp.currentValue!==undefined){
        this.mControl.setValue(this.selectedCountryGroup);
      }
      if(propName==="selectedCountryGroupId" && changedProp.currentValue!==undefined){
        this.addresservice.getCountryGroups({id: this.selectedCountryGroupId}).subscribe(res=>{
          this.selectedCountryGroup = res[0];
          this.mControl.setValue(this.selectedCountryGroup);
        });
      }
      if(propName==="selectedCountryGroupId" && changedProp.previousValue!==undefined && changedProp.currentValue===undefined){
        this.mControl.setValue(null);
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
    this.selectedCountryGroup = event.option.value;
    this.selected.emit(event.option.value);
  }

  openCreateEditDialog(){
    var data = {};

    if(this.selectedCountryGroup){
      data['countryGroup'] = this.selectedCountryGroup;
      data['title'] = `Edit CountryGroup Account ${this.selectedCountryGroup.name}`;
    }
    this.dialogRef = this.dialog.open(AddEditCountryGroupComponent, {
      width: '1000px',
      height: '600px',
      data: data
    });

    this.dialogRef.afterClosed().subscribe((result: CountryGroup)=>{
      if(result){
        this.countrygroupList.push(result);
        this.selectedCountryGroup = result;
        this.mControl.setValue(this.selectedCountryGroup);
      }
    });
  }

  clearSelection(){
    this.selected.emit(undefined);
    this.selectedCountryGroup = undefined;
    this.mControl.setValue(null);
  }
}
