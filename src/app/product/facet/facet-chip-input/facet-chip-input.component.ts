import { Component, OnInit, 
		ViewChild, EventEmitter, 
		ElementRef, Inject, 
		Input, OnChanges, SimpleChange } from '@angular/core';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import { MatDialogRef, MatSnackBar, 
		MatChipInputEvent, MatAutocompleteSelectedEvent, 
		MAT_DIALOG_DATA, MatAutocomplete } from '@angular/material';
import { FormControl } from '@angular/forms';
import { BehaviorSubject, Observable, of as observableOf } from 'rxjs';
import { map, startWith, switchMap, filter } from 'rxjs/operators';
import { FacetService } from '../facet.service';

import { Facet } from '../facet';


@Component({
  selector: 'app-facet-chip-input',
  templateUrl: './facet-chip-input.component.html',
  styleUrls: ['./facet-chip-input.component.scss']
})
export class FacetChipInputComponent implements OnInit {

	@Input()
	public facet: Facet;
	@Input()
	public isRemoveOnSeverFlag: boolean = false;
	@Input()
	public isSelection: boolean = false;
	
	@Input()
	selectedValues: Array<string>=[];
  	filteredList: Observable<String[]>;
  	facetControl=new FormControl();
  	readonly separatorKeysCodes: number[] = [ENTER, COMMA];

  	@ViewChild('facetInput', {static: false}) facetInput: ElementRef<HTMLInputElement>;
  	@ViewChild('facetAuto', {static: false}) facetAuto: MatAutocomplete;
  	
  	constructor(
  		private facetService: FacetService,
  	) { }

  	ngOnInit() {
  		this.filteredList = this.facetControl.valueChanges.pipe(
	    startWith(''),
	    map((filterStr: string) => {
	      var list = this._filter(filterStr, this.facet.values)
	      return list;
	    }));
  	}

  	ngOnChanges(changes: {[propKey: string]: SimpleChange}) {
	    for (let propName in changes) {
	    	let changedProp = changes[propName];
	    	if(!this.isSelection && propName.toLowerCase() === "facet" && changedProp.currentValue !== undefined){
	    		this.selectedValues = this.facet.values;
	    		console.log(this.selectedValues);
	    	}
	    }
	}


  	_filter(value:string, list: Array<any>): Array<any>{
	    if(list && value && typeof value==="string"){
	      	const filterValue = value.toLowerCase();
	        var list = list.filter(option => option.toLowerCase().includes(filterValue) 
	        	&& this.selectedValues.indexOf(option)<0);  
	        return list;
	    } else if(list){
	      return list.filter(option => this.facet.values.indexOf(option)<0);
	    }
	  } 

	selected(event: MatAutocompleteSelectedEvent){
	    this.selectedValues.push(event.option.value);
	    this.facetControl.setValue(null);
	    this.facetInput.nativeElement.value='';
	}

	remove(value: string): void {
	    const index = this.selectedValues.indexOf(value);

	    if (index >= 0) {
	      this.selectedValues.splice(index, 1);
	    }

	    if(this.isRemoveOnSeverFlag){
	    	this.facetService.updateFacet(this.facet)
	      	.subscribe((facet)=>{

	      	}, (err)=>alert("Failed to delete facet value"));	
	    }
	}

	add(event: MatChipInputEvent): void {
	    const input = event.input;
	    const value = event.value;

	    // Add our facet
	    if (value.trim() !== "" && !this.facetAuto.isOpen) {
	    	this.selectedValues.push(value);
	      this.facetService.updateFacet(this.facet)
	      .subscribe((facet)=>{

	      }, (err)=>alert("Could not create facet value"));
	    }

	    // Reset the input value
	    if (input) {
	      input.value = '';
	    }
	}

	getFacetValues(): any{
		return {facet: this.facet, values: this.selectedValues};
	}

	resetSelectedValues(){
		this.selectedValues = [];
	}
}
