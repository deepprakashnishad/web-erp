import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { FiscalPositionComponent } from '../fiscal-position.component';
import { FiscalPosition } from '../fiscal-position';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatTable } from '@angular/material';
import { AccountsService } from '../../accounts.service';
import { NotifierService } from 'angular-notifier';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { TaxAccountMapperComponent } from '../../tax-account-mapper/tax-account-mapper.component';
import { TaxAccountMap } from '../../tax-account-map';
import { TaxMap } from '../../tax-map';
import { TaxMapperComponent } from '../../tax-mapper/tax-mapper.component';

@Component({
  selector: 'app-create-edit-fiscal-position',
  templateUrl: './create-edit-fiscal-position.component.html',
  styleUrls: ['./create-edit-fiscal-position.component.scss']
})
export class CreateEditFiscalPositionComponent implements OnInit {

  public fiscalPosition: FiscalPosition = new FiscalPosition();
  public fiscalPositionForm: FormGroup;
  public arrTaxAccountMap: Array<TaxAccountMap>=[];
  public arrTaxMap: Array<TaxMap>=[];
  displayedColumns: Array<string> = ["taxAccount", "taxAccountToApply", "actions"];
  @ViewChild("taxMapTable", {static: false}) taxMapTable: MatTable<Element>;
  @ViewChild("taxAccountMapTable", {static: false}) taxAccountMapTable: MatTable<Element>;

  constructor(
    private dialogRef: MatDialogRef<CreateEditFiscalPositionComponent>,
    @Inject(MAT_DIALOG_DATA)private data: FiscalPosition,
    private accountsService: AccountsService,
    private notifier: NotifierService,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.fiscalPositionForm = this.fb.group({
      name: ['', [Validators.required]],
      isActive: [''],
      detectAutomatically: [''],
      legalNotes: [''],
      vatRequired: ['']
    });

    if(Object.keys(this.data).length>0){
      this.fiscalPosition = this.data;
      this.initializeForm();  
    }
  }

  initializeForm(){
    this.fiscalPositionForm.get("name").setValue(this.fiscalPosition.name);
    this.fiscalPositionForm.get("legalNotes").setValue(this.fiscalPosition.legalNotes);
    this.accountsService.getTaxAccountMapFromIdMap(this.fiscalPosition.arrTaxAccountMap).subscribe(res=>{
      this.arrTaxAccountMap = res;
      this.taxAccountMapTable.renderRows();
    });

    this.accountsService.getTaxMapFromIdMap(this.fiscalPosition.arrTaxMap).subscribe(res=>{
      this.arrTaxMap = res;
      this.taxMapTable.renderRows();
    });
  }

  discard(){
    this.dialogRef.close();
  }

  saveFiscalPosition(){
    this.fiscalPosition.name = this.fiscalPositionForm.get("name").value;
    this.fiscalPosition.legalNotes = this.fiscalPositionForm.get("legalNotes").value;
    this.fiscalPosition.arrTaxAccountMap = this.arrTaxAccountMap.map((ele: TaxAccountMap)=>{
      return {taxAccountId: ele.taxAccount.id, taxAccountToApplyId: ele.taxAccountToApply.id};
    });
    this.fiscalPosition.arrTaxMap = this.arrTaxMap.map((ele: TaxMap)=>{
      return {taxId: ele.tax.id, taxToApplyId: ele.taxToApply.id};
    });

    if(this.fiscalPosition.id){
      this.accountsService.updateFiscalPosition(this.fiscalPosition).subscribe(res=>{
        this.fiscalPosition = res;
        this.notifier.notify("success", `Fiscal position ${this.fiscalPosition.name} updated successfully`);
        this.dialogRef.close(this.fiscalPosition);
      });
    }else{
      this.accountsService.addFiscalPosition(this.fiscalPosition).subscribe(res=>{
        this.fiscalPosition = res;
        this.notifier.notify("success", `Fiscal position ${this.fiscalPosition.name} created successfully`);
        this.dialogRef.close(this.fiscalPosition);
      });
    }
  }

  openAddEditTaxAccountMapDialog(taxAccountMap, index){
    const dialogRef = this.dialog.open(TaxAccountMapperComponent, {
      width: "600px",
      height:"600px",
      data: {taxAccountMap: taxAccountMap}
    });

    dialogRef.componentInstance.taxAccountMapSelectionCompleted.subscribe(res=>{
      if(res){
        if(index===-1){
          this.arrTaxAccountMap.push(res);
        }else{
          this.arrTaxAccountMap[index]=res;
        }
        this.taxAccountMapTable.renderRows();
      }
    })
  }

  deleteTaxAccountMap(taxAccountMap, index){
    this.arrTaxAccountMap.splice(index, 1);
    this.taxAccountMapTable.renderRows();
  }

  openAddEditTaxMapDialog(taxMap, index){
    const dialogRef = this.dialog.open(TaxMapperComponent, {
      width: "600px",
      height:"600px",
      data: {taxMap: taxMap}
    });

    dialogRef.componentInstance.taxMapSelectionCompleted.subscribe(res=>{
      if(res){
        console.log(res);
        if(index===-1){
          this.arrTaxMap.push(res);
        }else{
          this.arrTaxMap[index]=res;
        }
        this.taxMapTable.renderRows();
      }
    })
  }

  deleteTaxMap(taxMap, index){
    this.arrTaxMap.splice(index, 1);
    this.taxMapTable.renderRows();
  }

  countryGroupSelected(event){
    this.fiscalPosition.countryGroup = event.id;
    this.fiscalPosition.country = null;
  }

  countrySelected(event){
    this.fiscalPosition.country = event.id;
    this.fiscalPosition.countryGroup = null;
  }
}
