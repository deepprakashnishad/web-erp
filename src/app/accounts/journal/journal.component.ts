import { Component, OnInit, ChangeDetectorRef, Inject, ViewChild } from '@angular/core';
import { MatSnackBar, MatAutocompleteSelectedEvent,MatDialog, MatDialogRef, MAT_DIALOG_DATA, MatTable, 
       } from '@angular/material';
import { AuthenticationService } from '../../authentication/authentication.service';
import {AccountsService} from './../accounts.service';
import { DialogService } from '../../shared/components/confirm-dialog/dialog.service';
import { Journal } from './journal';
import { NotifierService } from 'angular-notifier';
import { CreateEditJournalComponent } from './create-edit-journal/create-edit-journal.component';


@Component({
  selector: 'app-journal',
  templateUrl: './journal.component.html',
  styleUrls: ['./journal.component.scss']
})
export class JournalComponent implements OnInit {

	journals: Array<Journal> = [];
  isEditPermitted: boolean = false;
  isAddPermitted: boolean = false;
  displayedColumns: string[] = ["name", "actions"];
  @ViewChild(MatTable, {static: false}) table: MatTable<Element>;


  constructor(
    private accountsService: AccountsService,
    private notifier: NotifierService,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
      this.initializeTable();
  }

  initializeTable(){
    this.accountsService.getJournals({}).subscribe((res)=>{
      this.journals = res;
    });
  }

  deleteJournal(id: string, index: number){
    this.accountsService.deleteJournals(id).subscribe((res)=>{
      this.journals.splice(index, 1);
      this.table.renderRows();
      this.notifier.notify("success", "Fiscal  position deleted successfully");
    })
  }

  openCreateEditJournalDialog(journal, index){
    var title = "Create Journal"
    if(index > -1){
      title = "Edit Journal";
    }
    const dialogRef = this.dialog.open(CreateEditJournalComponent, {
      width: "800px",
      height: "600px",
      data: {journal: journal, "title": title}
    });

    dialogRef.afterClosed().subscribe(result=>{
      if(result){
        if(index>-1){
          this.journals[index] = result;
        }else{
          this.journals.push(result);
        }
        
        this.table.renderRows();
      }
    })
  }
}
