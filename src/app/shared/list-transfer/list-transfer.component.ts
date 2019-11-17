import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators'
import { MatAutocompleteSelectedEvent } from '@angular/material'
import { FormControl, FormGroup, FormBuilder } from '@angular/forms'

@Component({
  selector: 'app-list-transfer',
  templateUrl: './list-transfer.component.html',
  styleUrls: ['./list-transfer.component.scss']
})
export class ListTransferComponent implements OnInit {

	@Input('itemName') itemName:string;
	@Input ('panelHeader1') selectedPanelHeader: string;
	@Input('panelHeader2') completeListPanelHeader:string;
	@Input('inputList') itemList:Array<any>
	@Input() filterProperty: string
	selectedItemList: Array<any>=[];
	@Output() saveItemList = new EventEmitter<Array<any>>();
	inputForm: FormGroup
	readonly separatorKeysCodes: number[] = [ENTER, COMMA];

	filteredList: Observable<any[]>;

	constructor(private fb: FormBuilder,) {
		this.inputForm = fb.group({
  				inputControl: []
  			});
	}

  	ngOnInit() {
		this.filteredList = this.inputForm.controls['inputControl'].valueChanges.pipe(
        startWith(null),
        map((filterStr: string | null) => {
          if(filterStr){
            if(typeof filterStr==="string")
             return this._filter(filterStr)
          }else{
            if(this.itemList)
              return this.itemList.filter(course=>this.selectedItemList.indexOf(course)==-1)
          }
        }))


  	}

	private _filter(value: string): any[] {
	    const filterValue = value.toLowerCase();

	    return this.itemList
		    .filter(item=>this.selectedItemList.indexOf(item)==-1)
		    .filter((item) => item[this.filterProperty].toLowerCase().indexOf(filterValue) >= 0);
	}

	selectItem(item: any): void {
	    let index = this.selectedItemList.indexOf(item);

	    if (index >= 0) {
	      this.selectedItemList.splice(index, 1);
	    } else {
	      this.selectedItemList.push(item);
	    }
	}

	removeItem(item: any):void{
	    let index = this.selectedItemList.indexOf(item);    
	    this.selectedItemList.splice(index, 1);
	}

	isSelected(item: any): boolean {
	    const index = this.selectedItemList.indexOf(item);
	    return index >= 0;
	}

	selected(event: MatAutocompleteSelectedEvent): void {
	    this.selectedItemList.push(event.option.value);
	    this.inputForm.controls['inputControl'].setValue('');
	    this.inputForm.controls['inputControl'].setValue(null);
	}

	getPropertyOfSelectedItemList(property:string='id'):Array<any>{
		return this.selectedItemList.map((item)=>item[property])
	}

	resetForm(){

	}

	save(){
		let dummy = this.getPropertyOfSelectedItemList()
		this.saveItemList.emit(dummy)
	}

	setSelectedItemList(items: Array<any>, propertyName){
		items.map((selectedItem)=>{
			this.itemList.map((item)=> {
				if(item[propertyName]===selectedItem[propertyName]){
					this.selectedItemList.push(item)
				}
			})
		})
	}

	log(){
		console.log(this.itemName)
	}
}
