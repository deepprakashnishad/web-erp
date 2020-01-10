import { Component, OnInit, ViewChild, EventEmitter, ElementRef, Input, Output } from '@angular/core';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import { MatDialog, MatChipInputEvent, MatAutocompleteSelectedEvent, MatAutocomplete, MatAutocompleteTrigger } from '@angular/material';
import { FormControl } from '@angular/forms';
import { BehaviorSubject, Observable, of as observableOf } from 'rxjs';
import { map, startWith, switchMap, filter } from 'rxjs/operators';
import { AddressService } from '../address.service';
import { Country } from '../country';
import { AddEditCountryComponent } from '../add-edit-country/add-edit-country.component';


@Component({
  selector: 'app-country-chip-input',
  templateUrl: './country-chip-input.component.html',
  styleUrls: ['./country-chip-input.component.scss']
})
export class CountryChipInputComponent implements OnInit {

	@Input() placeholder:string = "Country List";
	@Output('selectedCountryesModified') selectedCountryesModified = new EventEmitter<Country[]>(); 
	@Input() countries?: Array<Country>=[];
  	allCountries: Array<Country>;
  	countryFilteredList: Observable<any[]>;
  	countryControl=new FormControl();
	readonly separatorKeysCodes: number[] = [ENTER, COMMA];

  	@ViewChild('countryInput', {static: false}) countryInput: ElementRef<HTMLInputElement>;
  	@ViewChild('countryAuto', {static: false}) countryAuto: MatAutocomplete;
	@ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
	  
  	constructor(
      private addressService: AddressService,
      private dialog: MatDialog
  	) { }

  	ngOnInit() {
		if(!this.countries){
			this.countries = [];
		}
		var criteria = {};

		this.countryFilteredList = this.countryControl.valueChanges.pipe(
		startWith(null),
		map((filterStr: string | null) => {
			return this._filter(filterStr, this.allCountries);
		}));
  
  		this.addressService.getCountries(criteria).subscribe(res => {
			this.allCountries = res;
		});
	}
	  
	onFocus(){
		this.trigger._onChange(""); 
    	this.trigger.openPanel();
	}

  	_filter(value:string, list: Array<any>): Array<any>{
	    if(value && typeof value==="string"){
	      const filterValue = value.toLowerCase();
			return list.filter(option => 
				(option.name.toLowerCase().includes(filterValue) && this.countries.every(ele=>ele.id!==option.id)));  
	    } else if(list){
	      return list.filter(option => this.countries.every(ele=>ele.id!==option.id));
	    }
	  } 

	selected(event: MatAutocompleteSelectedEvent){
	    this.countries.push(event.option.value);
	    this.countryControl.setValue(null);
		this.countryInput.nativeElement.value='';
		this.selectedCountryesModified.emit(this.countries.map(res=>res));
	}

	remove(country: Country): void {
	    const index = this.countries.indexOf(country);

	    if (index >= 0) {
		  	this.countries.splice(index, 1);
			this.selectedCountryesModified.emit(this.countries.map(res=>res));
	    }
	}
  
	openCreateEditDialog(){
		const dialogRef = this.dialog.open(AddEditCountryComponent, {
			width: '800px',
			height: '600px',
			data: {
			}
		});

		dialogRef.afterClosed().subscribe(result => {
			if(result){
        this.allCountries.push(result);
        this.countries.push(result);
      }
		});
	}
}

