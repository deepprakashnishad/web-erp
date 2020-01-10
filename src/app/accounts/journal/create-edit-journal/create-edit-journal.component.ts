import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { Journal } from '../journal';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatTable } from '@angular/material';
import { AccountsService } from '../../accounts.service';
import { NotifierService } from 'angular-notifier';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-edit-journal',
  templateUrl: './create-edit-journal.component.html',
  styleUrls: ['./create-edit-journal.component.scss']
})
export class CreateEditJournalComponent implements OnInit {

  public journal: Journal = new Journal();
  public journalForm: FormGroup;
  title: string="Create Journal";
  displayedColumns: Array<string> = ["taxAccount", "taxAccountToApply", "actions"];
  @ViewChild("taxMapTable", {static: false}) taxMapTable: MatTable<Element>;
  @ViewChild("taxAccountMapTable", {static: false}) taxAccountMapTable: MatTable<Element>;

  constructor(
    private dialogRef: MatDialogRef<CreateEditJournalComponent>,
    @Inject(MAT_DIALOG_DATA)private data: any,
    private accountsService: AccountsService,
    private notifier: NotifierService,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.journalForm = this.fb.group({
      name: ['', [Validators.required]],
      type: [''],
      shortCode: [''],
      groupInvoiceLines:[''],
      debitElectronic:[false],
      debitManual: [false],
      paymentMethodManual:[false]
    });

    if(Object.keys(this.data.journal).length>0){
      this.journal = this.data.journal;
      this.title = this.data.title;
      this.initializeForm();  
    }    
  }

  initializeForm(){
    this.journalForm.get("name").setValue(this.journal.name);
  }

  discard(){
    this.dialogRef.close();
  }

  saveJournal(){
    this.journal.name = this.journalForm.get("name").value;

    if(this.journal.id){
      this.accountsService.updateJournal(this.journal).subscribe(res=>{
        this.journal = res;
        this.notifier.notify("success", `Journal ${this.journal.name} updated successfully`);
        this.dialogRef.close(this.journal);
      });
    }else{
      this.accountsService.addJournal(this.journal).subscribe(res=>{
        this.journal = res;
        this.notifier.notify("success", `Journal ${this.journal.name} created successfully`);
        this.dialogRef.close(this.journal);
      });
    }
  }

  creditAccountSelected(event){
    this.journal.creditAccountId = event.id;
  }

  debitAccountSelected(event){
    this.journal.debitAccountId = event.id;
  }

  selectedProfitAccount(event){
    this.journal.profitAccountId = event.id;
  }

  selectedLossAccount(event){
    this.journal.lossAccountId = event.id;
  }  
}
