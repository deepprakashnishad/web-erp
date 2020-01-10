import { Component, OnInit, Input, Output, EventEmitter, ViewChild, OnChanges, SimpleChange } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog, MatAutocompleteTrigger, MatAutocompleteSelectedEvent, MatDialogRef } from '@angular/material';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { CreateEditJournalComponent } from './../create-edit-journal/create-edit-journal.component';
import { Journal } from '../journal';
import { AccountsService } from './../../accounts.service';

@Component({
  selector: 'app-search-journal',
  templateUrl: './search-journal.component.html',
  styleUrls: ['./search-journal.component.scss']
})
export class SearchJournalComponent implements OnInit, OnChanges {

  @Input() disabled: boolean = false;
  @Input() placeholder?: string = "Select Fiscal Position";
  @Input() selectedJournal?: Journal;
  @Input() selectedJournalId?: string;
  @Output() selected = new EventEmitter<Journal>()
  public mControl = new FormControl();
  itemFilteredList: Observable<Journal[]>
  @ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
  dialogRef: MatDialogRef<CreateEditJournalComponent>;

  journalList: Array<Journal> = [];

  constructor(
    private dialog: MatDialog,
    private AccountsService: AccountsService
  ) { }

  ngOnInit() {
    this.AccountsService.getJournals({}).subscribe((res)=>{
      this.journalList = res;
    });

    this.itemFilteredList = this.mControl.valueChanges.pipe(
    startWith(''),
    map((filterStr: string | null) => {
      if(filterStr){
        if(typeof filterStr==="string")
          return this._filter(filterStr, this.journalList)
      }else{
        return this.journalList
      }
    }));
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}){
    let log: string[] = [];
    for (let propName in changes) {
      let changedProp = changes[propName];
      if(propName==="selectedJournal" && changedProp.currentValue!==undefined){
        this.mControl.setValue(this.selectedJournal);
      }
      if(propName==="selectedJournalId" && changedProp.currentValue!==undefined){
        this.AccountsService.getJournals({id: this.selectedJournalId}).subscribe(res=>{
          this.selectedJournal = res[0];
          this.mControl.setValue(this.selectedJournal);
        });
      }

      if(propName==="selectedJournalId" && changedProp.previousValue!==undefined && changedProp.currentValue===undefined){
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
    this.selectedJournal = event.option.value;
    this.selected.emit(event.option.value);
  }

  openCreateEditDialog(){
    var data = {};

    if(this.selectedJournal){
      data['journal'] = this.selectedJournal;
      data['title'] = `Edit Journal Account ${this.selectedJournal.name}`;
    }
    this.dialogRef = this.dialog.open(CreateEditJournalComponent, {
      width: '1000px',
      height: '600px',
      data: data
    });

    this.dialogRef.afterClosed().subscribe((result: Journal)=>{
      if(result){
        if(this.selectedJournal){
          this.AccountsService.getJournals({}).subscribe((res)=>{
            this.journalList = res;
          });   
        }else{
          this.journalList.push(result);
        }
        this.selectedJournal = result;
        this.mControl.setValue(this.selectedJournal);
        this.selected.emit(this.selectedJournal);
      }
    });
  }

  clearSelection(){
    this.selected.emit(undefined);
    this.selectedJournal = undefined;
    this.mControl.setValue(null);
  }
}
