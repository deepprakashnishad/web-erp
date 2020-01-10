import { Component, OnInit, ChangeDetectorRef, Inject, ViewChild } from '@angular/core';
import { MatSnackBar, MatAutocompleteSelectedEvent,MatDialog, MatDialogRef, MAT_DIALOG_DATA, MatTable, 
       } from '@angular/material';
import { AuthenticationService } from '../../authentication/authentication.service';
import {AccountsService} from './../accounts.service';
import { DialogService } from '../../shared/components/confirm-dialog/dialog.service';
import { FiscalPosition } from './fiscal-position';
import { NotifierService } from 'angular-notifier';
import { CreateEditFiscalPositionComponent } from './create-edit-fiscal-position/create-edit-fiscal-position.component';


@Component({
  selector: 'app-fiscal-position',
  templateUrl: './fiscal-position.component.html',
  styleUrls: ['./fiscal-position.component.scss']
})
export class FiscalPositionComponent implements OnInit {

	fiscalPositions: Array<FiscalPosition> = [];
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
    this.accountsService.getFiscalPositions({}).subscribe((res)=>{
      this.fiscalPositions = res;
    });
  }

  deleteFiscalPosition(id: string, index: number){
    this.accountsService.deleteFiscalPositions(id).subscribe((res)=>{
      this.fiscalPositions.splice(index, 1);
      this.table.renderRows();
      this.notifier.notify("success", "Fiscal  position deleted successfully");
    })
  }

  openCreateEditFiscalPositionDialog(fiscalPosition, index){
    const dialogRef = this.dialog.open(CreateEditFiscalPositionComponent, {
      width: "800px",
      height: "600px",
      data: fiscalPosition
    });

    dialogRef.afterClosed().subscribe(result=>{
      if(result){
        if(index>-1){
          this.fiscalPositions[index] = result;
        }else{
          this.fiscalPositions.push(result);
        }
        
        this.table.renderRows();
      }
    })
  }
}
