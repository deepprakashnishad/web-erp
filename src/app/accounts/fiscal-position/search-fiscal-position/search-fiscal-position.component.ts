import { Component, OnInit, Input, Output, EventEmitter, ViewChild, OnChanges, SimpleChange } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog, MatAutocompleteTrigger, MatAutocompleteSelectedEvent, MatDialogRef } from '@angular/material';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { CreateEditFiscalPositionComponent } from './../create-edit-fiscal-position/create-edit-fiscal-position.component';
import { FiscalPosition } from '../fiscal-position';
import { AccountsService } from './../../accounts.service';

@Component({
  selector: 'app-search-fiscal-position',
  templateUrl: './search-fiscal-position.component.html',
  styleUrls: ['./search-fiscal-position.component.scss']
})
export class SearchFiscalPositionComponent implements OnInit, OnChanges {

  @Input() disabled: boolean = false;
  @Input() placeholder?: string = "Select Fiscal Position";
  @Input() selectedFiscalPosition?: FiscalPosition;
  @Input() selectedFiscalPositionId?: string;
  @Output() selected = new EventEmitter<FiscalPosition>()
  public mControl = new FormControl();
  itemFilteredList: Observable<FiscalPosition[]>
  @ViewChild(MatAutocompleteTrigger, {static: false}) trigger;
  dialogRef: MatDialogRef<CreateEditFiscalPositionComponent>;

  fiscalpositionList: Array<FiscalPosition> = [];

  constructor(
    private dialog: MatDialog,
    private AccountsService: AccountsService
  ) { }

  ngOnInit() {
    this.AccountsService.getFiscalPositions({}).subscribe((res)=>{
      this.fiscalpositionList = res;
    });

    this.itemFilteredList = this.mControl.valueChanges.pipe(
    startWith(''),
    map((filterStr: string | null) => {
      if(filterStr){
        if(typeof filterStr==="string")
          return this._filter(filterStr, this.fiscalpositionList)
      }else{
        return this.fiscalpositionList
      }
    }));
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}){
    let log: string[] = [];
    for (let propName in changes) {
      let changedProp = changes[propName];
      if(propName==="selectedFiscalPosition" && changedProp.currentValue!==undefined){
        this.mControl.setValue(this.selectedFiscalPosition);
      }
      if(propName==="selectedFiscalPositionId" && changedProp.currentValue!==undefined){
        this.AccountsService.getFiscalPositions({id: this.selectedFiscalPositionId}).subscribe(res=>{
          this.selectedFiscalPosition = res[0];
          this.mControl.setValue(this.selectedFiscalPosition);
        });
      }

      if(propName==="selectedFiscalPositionId" && changedProp.previousValue!==undefined && changedProp.currentValue===undefined){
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
    this.selectedFiscalPosition = event.option.value;
    this.selected.emit(event.option.value);
  }

  openCreateEditDialog(){
    var data = {};

    if(this.selectedFiscalPosition){
      data['fiscalposition'] = this.selectedFiscalPosition;
      data['title'] = `Edit FiscalPosition Account ${this.selectedFiscalPosition.name}`;
    }
    this.dialogRef = this.dialog.open(CreateEditFiscalPositionComponent, {
      width: '1000px',
      height: '600px',
      data: data
    });

    this.dialogRef.afterClosed().subscribe((result: FiscalPosition)=>{
      if(result){
        if(this.selectedFiscalPosition){
          this.AccountsService.getFiscalPositions({}).subscribe((res)=>{
            this.fiscalpositionList = res;
          });   
        }else{
          this.fiscalpositionList.push(result);
        }
        this.selectedFiscalPosition = result;
        this.mControl.setValue(this.selectedFiscalPosition);
        this.selected.emit(this.selectedFiscalPosition);
      }
    });
  }

  clearSelection(){
    this.selected.emit(undefined);
    this.selectedFiscalPosition = undefined;
    this.mControl.setValue(null);
  }
}
