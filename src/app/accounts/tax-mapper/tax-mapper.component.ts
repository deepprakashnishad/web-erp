import { Component, OnInit, Inject, Output, EventEmitter, Input } from '@angular/core';
import { Tax } from '../tax/tax';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material';
import { TaxService } from '../tax/tax.service';
import { TaxMap } from '../tax-map';

@Component({
  selector: 'app-tax-mapper',
  templateUrl: './tax-mapper.component.html',
  styleUrls: ['./tax-mapper.component.scss']
})
export class TaxMapperComponent implements OnInit {

  taxMap: TaxMap = new TaxMap();
  @Output() taxMapSelectionCompleted = new  EventEmitter<TaxMap>();

  constructor(
    private taxService: TaxService,
    private dialogRef: MatDialogRef<TaxMapperComponent>,
    @Inject(MAT_DIALOG_DATA)private data?: any
  ) { }

  ngOnInit() {
    if(this.data.taxMap){
      this.taxMap = this.data.taxMap;
    }
  }

  taxSelected(event){
    this.taxMap.tax = event;
  }

  taxToApplySelected(event){
    this.taxMap.taxToApply = event;
  }

  addAndCreateMore(){
    this.addTaxMap();
    this.reset();    
  }

  addAndClose(){
    this.addTaxMap();
    this.close();
  }

  addTaxMap(){
    this.taxMapSelectionCompleted.emit(this.taxMap);
  }

  reset(){
    this.taxMap = new TaxMap();
  }

  close(){
    this.dialogRef.close();
  }
}
