import { Component, OnInit, Input, Output, EventEmitter, ViewChild, OnChanges, SimpleChange } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog, MatAutocompleteTrigger, MatAutocompleteSelectedEvent, MatDialogRef } from '@angular/material';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { AddEditCountryComponent } from './../add-edit-country/add-edit-country.component';
import { Country } from '../country';
import { AddressService } from './../address.service';

@Component({
  selector: 'app-search-country',
  templateUrl: './search-country.component.html',
  styleUrls: ['./search-country.component.scss']
})
export class SearchCountryComponent implements OnInit, OnChanges {

  @Input() placeholder?: string = "Select Country";
  @Input() selectedCountry?: Country;
  @Input() selectedCountryId?: string;
  @Output() selected = new EventEmitter<Country>()
  public mControl = new FormControl();
  itemFilteredList: Observable<Country[]>
  @ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
  dialogRef: MatDialogRef<AddEditCountryComponent>;

  countryList: Array<Country> = [];

  constructor(
    private dialog: MatDialog,
    private addressService: AddressService
  ) { }

  ngOnInit() {
    this.addressService.getCountries({}).subscribe((res)=>{
      this.countryList = res;
    });

    this.itemFilteredList = this.mControl.valueChanges.pipe(
    startWith(''),
    map((filterStr: string | null) => {
      if(filterStr){
        if(typeof filterStr==="string")
          return this._filter(filterStr, this.countryList)
      }else{
        return this.countryList
      }
    }));
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}){
    let log: string[] = [];
    for (let propName in changes) {
      let changedProp = changes[propName];
      if(propName==="selectedCountry" && changedProp.currentValue!==undefined){
        this.mControl.setValue(this.selectedCountry);
      }
      if(propName==="selectedCountryId" && changedProp.currentValue!==undefined){
        this.addressService.getCountries({id: this.selectedCountryId}).subscribe(res=>{
          this.selectedCountry = res[0];
          this.mControl.setValue(this.selectedCountry);
        });
      }

      if(propName==="selectedCountryId" && changedProp.previousValue!==undefined && changedProp.currentValue===undefined){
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
    this.selectedCountry = event.option.value;
    this.selected.emit(event.option.value);
  }

  openCreateEditDialog(){
    var data = {};

    if(this.selectedCountry){
      data['country'] = this.selectedCountry;
      data['title'] = `Edit Country Account ${this.selectedCountry.name}`;
    }
    this.dialogRef = this.dialog.open(AddEditCountryComponent, {
      width: '1000px',
      height: '600px',
      data: data
    });

    this.dialogRef.afterClosed().subscribe((result: Country)=>{
      if(result){
        if(this.selectedCountry){
          this.addressService.getCountries({}).subscribe((res)=>{
            this.countryList = res;
          });   
        }else{
          this.countryList.push(result);
        }
        this.selectedCountry = result;
        this.mControl.setValue(this.selectedCountry);
        this.selected.emit(this.selectedCountry);
      }
    });
  }

  clearSelection(){
    this.selected.emit(undefined);
    this.selectedCountry = undefined;
    this.mControl.setValue(null);
  }
}
