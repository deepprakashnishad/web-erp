import { Component, OnInit, ViewChild, EventEmitter, ElementRef, Inject, Input } from '@angular/core';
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
  selector: 'app-facet-input',
  templateUrl: './facet-input.component.html',
  styleUrls: ['./facet-input.component.scss']
})
export class FacetInputComponent implements OnInit {

	@Input()
	inputLabel : string = "Facets..."

	public facets: Array<Facet>=[];
  	allFacets: Array<Facet>;
  	facetFilteredList: Observable<any[]>;
  	facetControl=new FormControl();
  	readonly separatorKeysCodes: number[] = [ENTER, COMMA];

  	@ViewChild('facetInput', {static: false}) facetInput: ElementRef<HTMLInputElement>;
  	@ViewChild('facetAuto', {static: false}) facetAuto: MatAutocomplete;
  	
  	constructor(
  		private facetService: FacetService,
  	) { }

  	ngOnInit() {
  		this.facetService.getFacets().subscribe(facets => this.allFacets = facets);
	  	this.facetFilteredList = this.facetControl.valueChanges.pipe(
	    startWith(''),
	    map((filterStr: string | null) => {
	      return this._filter(filterStr, this.allFacets)
	    }));
  	}

  	_filter(value:string, list: Array<any>): Array<any>{
	    if(value && typeof value==="string"){
	      const filterValue = value.toLowerCase();
	        return list.filter(option => (option.title.toLowerCase()
	        	.includes(filterValue)) && this.facets.indexOf(option)<0);  
	    } else if(list){
	      return list.filter(option => this.facets.indexOf(option)<0);
	    }
	  } 

	selected(event: MatAutocompleteSelectedEvent){
	    this.facets.push(event.option.value);
	    this.facetControl.setValue(null);
	    this.facetInput.nativeElement.value='';
	}

	remove(facet: Facet): void {
	    const index = this.facets.indexOf(facet);

	    if (index >= 0) {
	      this.facets.splice(index, 1);
	    }
	}

	add(event: MatChipInputEvent): void {
	    const input = event.input;
	    const value = event.value;

	    // Add our facet
	    if (value.trim() !== "" && !this.facetAuto.isOpen) {
	      this.facetService.addFacet({title: value, description:""})
	      .subscribe((facet)=>{
	      	this.facets.push(facet);
	      	this.allFacets.push(facet);
	      }, (err)=>alert("Could not create facet"));
	    }

	    // Reset the input value
	    if (input) {
	      input.value = '';
	    }
	}
}
