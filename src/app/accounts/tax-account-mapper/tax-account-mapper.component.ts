import { Component, OnInit, Inject, Output, EventEmitter, Input } from '@angular/core';
import { Tax } from '../tax/tax';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material';
import { TaxService } from '../tax/tax.service';
import { TaxAccountMap } from '../tax-account-map';

@Component({
  selector: 'app-tax-account-mapper',
  templateUrl: './tax-account-mapper.component.html',
  styleUrls: ['./tax-account-mapper.component.scss']
})
export class TaxAccountMapperComponent implements OnInit {

  taxAccountMap: TaxAccountMap = new TaxAccountMap();
  @Output() taxAccountMapSelectionCompleted = new  EventEmitter<TaxAccountMap>();

  constructor(
    private taxService: TaxService,
    private dialogRef: MatDialogRef<TaxAccountMapperComponent>,
    @Inject(MAT_DIALOG_DATA)private data?: any
  ) { }

  ngOnInit() {
    if(this.data.taxAccountMap){
      this.taxAccountMap = this.data.taxAccountMap;
    }
  }

  taxAccountSelected(event){
    this.taxAccountMap.taxAccount = event;
  }

  taxAccountToApplySelected(event){
    this.taxAccountMap.taxAccountToApply = event;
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
    this.taxAccountMapSelectionCompleted.emit(this.taxAccountMap);
  }

  reset(){
    this.taxAccountMap = new TaxAccountMap();
  }

  close(){
    this.dialogRef.close();
  }
}
