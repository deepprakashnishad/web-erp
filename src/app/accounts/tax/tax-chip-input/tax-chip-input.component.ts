import { Component, OnInit, ViewChild, EventEmitter, ElementRef, Input, Output } from '@angular/core';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import { MatDialog, MatChipInputEvent, MatAutocompleteSelectedEvent, MatAutocomplete, MatAutocompleteTrigger } from '@angular/material';
import { FormControl } from '@angular/forms';
import { BehaviorSubject, Observable, of as observableOf } from 'rxjs';
import { map, startWith, switchMap, filter } from 'rxjs/operators';
import { TaxService } from '../tax.service';
import { TaxComponent } from '../tax.component';
import { Tax } from '../tax';


@Component({
  selector: 'app-tax-chip-input',
  templateUrl: './tax-chip-input.component.html',
  styleUrls: ['./tax-chip-input.component.scss']
})
export class TaxChipInputComponent implements OnInit {

	@Input() placeholder:string = "Taxes";
	@Output('selectedTaxesModified') selectedTaxesModified = new EventEmitter<Tax[]>(); 
	@Input() taxes?: Array<Tax>=[];
  	allTaxes: Array<Tax>;
  	taxFilteredList: Observable<any[]>;
  	taxControl=new FormControl();
	readonly separatorKeysCodes: number[] = [ENTER, COMMA];

  	@ViewChild('taxInput', {static: false}) taxInput: ElementRef<HTMLInputElement>;
  	@ViewChild('taxAuto', {static: false}) taxAuto: MatAutocomplete;
	@ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
	  
  	constructor(
      private taxService: TaxService,
  	) { }

  	ngOnInit() {
		if(!this.taxes){
			this.taxes = [];
		}
		var criteria = {};

		this.taxFilteredList = this.taxControl.valueChanges.pipe(
		startWith(null),
		map((filterStr: string | null) => {
			return this._filter(filterStr, this.allTaxes);
		}));
  
  		this.taxService.getTaxes(criteria).subscribe(res => {
			this.allTaxes = res;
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
				(option.name.toLowerCase().includes(filterValue) && this.taxes.every(ele=>ele.id!==option.id)));  
	    } else if(list){
	      return list.filter(option => this.taxes.every(ele=>ele.id!==option.id));
	    }
	  } 

	selected(event: MatAutocompleteSelectedEvent){
	    this.taxes.push(event.option.value);
	    this.taxControl.setValue(null);
		this.taxInput.nativeElement.value='';
		this.selectedTaxesModified.emit(this.taxes.map(res=>res));
	}

	remove(tax: Tax): void {
	    const index = this.taxes.indexOf(tax);

	    if (index >= 0) {
		  	this.taxes.splice(index, 1);
			this.selectedTaxesModified.emit(this.taxes.map(res=>res));
	    }
	}
  
	/* openTaxEditorDialog(){
		const dialogRef = this.dialog.open(TaxComponent, {
			width: '800px',
			height: '600px',
			data: {
			}
		});

		dialogRef.afterClosed().subscribe(result => {
			console.log(result);
		});
	} */
}

