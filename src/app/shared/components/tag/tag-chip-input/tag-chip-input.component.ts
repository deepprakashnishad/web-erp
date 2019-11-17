import { Component, OnInit, ViewChild, EventEmitter, ElementRef, Input, Output } from '@angular/core';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import { MatDialog, MatChipInputEvent, MatAutocompleteSelectedEvent, MatAutocomplete, MatAutocompleteTrigger } from '@angular/material';
import { FormControl } from '@angular/forms';
import { BehaviorSubject, Observable, of as observableOf } from 'rxjs';
import { map, startWith, switchMap, filter } from 'rxjs/operators';
import { TagService } from '../tag.service';
import { TagComponent } from '../tag.component';
import { Tag } from '../tag';


@Component({
  selector: 'app-tag-chip-input',
  templateUrl: './tag-chip-input.component.html',
  styleUrls: ['./tag-chip-input.component.scss']
})
export class TagChipInputComponent implements OnInit {

	public tags: Array<Tag>=[];
	@Input() inputStringList?: Array<string>;
  	@Input() type: string;
	@Input() inputLabel:string = "Tags";
	@Output('selectedTagsModified') selectedTagsModified= new EventEmitter<string[]>();
  	allTags: Array<Tag>;
  	tagFilteredList: Observable<any[]>;
  	tagControl=new FormControl();
	readonly separatorKeysCodes: number[] = [ENTER, COMMA];

  	@ViewChild('tagInput', {static: false}) tagInput: ElementRef<HTMLInputElement>;
	@ViewChild('tagAuto', {static: false}) tagAuto: MatAutocomplete;
	@ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
  	
  	constructor(
      private tagService: TagService,
      private dialog: MatDialog
  	) { }

  	ngOnInit() {
		var criteria = {};

		if(this.type){
			criteria = {type: this.type}
		}

		this.tagFilteredList = this.tagControl.valueChanges.pipe(
		startWith(''),
		map((filterStr: string | null) => {
			if(filterStr){
				return this._filter(filterStr, this.allTags)
			}else{
				return this._filter('', this.allTags);
			}
		}));
  
  		this.tagService.getTags(criteria).subscribe(tags => {
			this.allTags = tags;
			if(this.inputStringList){
				this.tags = this.allTags.filter(tag => this.inputStringList.includes(tag.name));
			}
		});
  	}

  	_filter(value:string, list: Array<any>): Array<any>{
	    if(value && typeof value==="string"){
	      const filterValue = value.toLowerCase();
			return list.filter(option => (option.name.toLowerCase().includes(filterValue) 
			|| option.type.toLowerCase().includes(filterValue)) && this.tags.indexOf(option)<0);  
	    } else if(list){
	      return list.filter(option => this.tags.indexOf(option)<0);
	    }
	  } 

	selected(event: MatAutocompleteSelectedEvent){
	    this.tags.push(event.option.value);
	    this.tagControl.setValue(null);
		this.tagInput.nativeElement.value='';
		this.selectedTagsModified.emit(this.tags.map(res=>res.name));
	}

	remove(tag: Tag): void {
	    const index = this.tags.indexOf(tag);

	    if (index >= 0) {
		  	this.tags.splice(index, 1);
			this.selectedTagsModified.emit(this.tags.map(res=>res.name));
	    }
	}

	add(event: MatChipInputEvent): void {
    const input = event.input;
    const value = event.value;
	var tag: Tag = new Tag();
	tag.name = value;
	tag.type = this.type;
    // Add our tag
    if (value.trim() !== "" && !this.tagAuto.isOpen) {
      this.tagService.addTag(tag)
      .subscribe((tag)=>{
        this.tags.push(tag);
		this.allTags.push(tag);
		this.selectedTagsModified.emit(this.tags.map(res=>res.name));
      }, (err)=>alert("Could not create tag"));
    }

    // Reset the input value
    if (input) {
      input.value = '';
    }
  }
  
  openTagEditorDialog(){
    const dialogRef = this.dialog.open(TagComponent, {
		width: '800px',
		height: '600px',
		data: {
		  type: this.type
		}
	});

    dialogRef.afterClosed().subscribe(result => {
      console.log(result);
    });
  }

  onFocus(){
	this.trigger._onChange(""); 
    this.trigger.openPanel();
  }
}

