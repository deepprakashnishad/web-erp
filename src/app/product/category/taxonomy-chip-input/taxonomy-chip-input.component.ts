import { Component, OnInit, ViewChild, EventEmitter, ElementRef, Inject, Input, Output } from '@angular/core';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import { MatDialogRef, MatSnackBar, 
		MatChipInputEvent, MatAutocompleteSelectedEvent, 
		MAT_DIALOG_DATA, MatAutocomplete, MatAutocompleteTrigger, MatDialog } from '@angular/material';
import { FormControl } from '@angular/forms';
import { BehaviorSubject, Observable, of as observableOf } from 'rxjs';
import { map, startWith, switchMap, filter } from 'rxjs/operators';
import { CategoryService } from '../category.service';

import { Category } from '../category';
import { TaxonomySelectorComponent } from '../taxonomy-selector/taxonomy-selector.component';


@Component({
  selector: 'app-taxonomy-chip-input',
  templateUrl: './taxonomy-chip-input.component.html',
  styleUrls: ['./taxonomy-chip-input.component.scss']
})
export class TaxonomyChipInputComponent implements OnInit {

	@Input()placeholder:string = "Categories";
	@Input()excludeCategory: string='';
	@Output() selectedCategoriesModified = new EventEmitter<Array<string>>();
	@Input() categories: Array<string>;
  	allCategories: Array<string>;
  	categoryFilteredList: Observable<any[]>;
  	categoryControl=new FormControl();
  	readonly separatorKeysCodes: number[] = [ENTER, COMMA];

  	@ViewChild('categoryInput', {static: false}) categoryInput: ElementRef<HTMLInputElement>;
	@ViewChild('categoryAuto', {static: false}) categoryAuto: MatAutocomplete;
	@ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
  	
  	constructor(
		private categoryService: CategoryService,
		private dialog: MatDialog  
  	) { }

  	ngOnInit() {
  		this.categoryService.getCategories().subscribe(
			categories => this.allCategories = categories.map(category=> category.title)
		);
	  	this.categoryFilteredList = this.categoryControl.valueChanges.pipe(
	    startWith(''),
	    map((filterStr: string | null) => {
	      return this._filter(filterStr, this.allCategories)
		}));
		
		if(!this.categories){
			this.categories = [];
		}
  	}

  	_filter(value:string, list: Array<any>): Array<any>{
	    if(value && typeof value==="string"){
	      const filterValue = value.toLowerCase();
	        return list.filter(option => (option.toLowerCase()
	        	.includes(filterValue)) && this.categories.indexOf(option)<0
			&& option.toLowerCase() 
			!== this.excludeCategory.toLowerCase());  
	    } else if(list){
	      return list.filter(option => this.categories.indexOf(option)<0);
	    }
	  } 

	selected(event: MatAutocompleteSelectedEvent){
	    this.categories.push(event.option.value);
	    this.categoryControl.setValue(null);
		this.categoryInput.nativeElement.value='';
		this.selectedCategoriesModified.emit(this.categories);
	}

	remove(category: string): void {
	    const index = this.categories.indexOf(category);

	    if (index >= 0) {
		  this.categories.splice(index, 1);
		  this.selectedCategoriesModified.emit(this.categories);
	    }
	}

	add(event: MatChipInputEvent): void {
	    const input = event.input;
	    const value = event.value;

	    // Add our category
	    if (value.trim() !== "" && !this.categoryAuto.isOpen) {
	      this.categoryService.addCategory({title: value})
	      .subscribe((category)=>{
	      	this.categories.push(category.title);
			this.allCategories.push(category.title);
			this.selectedCategoriesModified.emit(this.categories);
	      }, (err)=>alert("Could not create category"));
	    }

	    // Reset the input value
	    if (input) {
	      input.value = '';
	    }
	}

	onFocus(){
		this.trigger._onChange('');
		this.trigger.openPanel();
	}

	openTaxonomySelectorDialog(){
		const dialogRef = this.dialog.open(TaxonomySelectorComponent, {
			width: "800px",
			height: "600px",
		});

		dialogRef.afterClosed().subscribe((result: Array<string>)=>{
			if(result){
				var newSelectedCategories: string[] = result.filter((value)=> this.categories.indexOf(value)<0);
				this.categories = this.categories.concat(newSelectedCategories);
				this.selectedCategoriesModified.emit(this.categories);
			}
		});
	}
}

