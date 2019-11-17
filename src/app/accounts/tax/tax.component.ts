import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CreateTaxComponent } from './create-tax/create-tax.component';
import { MatSnackBar, MatAutocompleteSelectedEvent,MatDialog, MatDialogRef, 
       } from '@angular/material';
import { AuthenticationService } from '../../authentication/authentication.service';
import {TaxService} from './tax.service';
import { DialogService } from '../../shared/components/confirm-dialog/dialog.service';
import { Tax } from './tax';
import { AccountsService } from '../accounts.service';
import { NotifierService } from 'angular-notifier';


@Component({
  selector: 'app-tax',
  templateUrl: './tax.component.html',
  styleUrls: ['./tax.component.scss']
})
export class TaxComponent implements OnInit {

	taxes: Array<Tax> = [];
  isEditPermitted: boolean = false;
  isAddPermitted: boolean = false;
  displayedColumns: string[] = ["name", "scope", "shortName", "isActive", "actions"];

  constructor(
  	private taxService: TaxService,
    private accountsService: AccountsService,
    private authenticationService: AuthenticationService,
    private notifier: NotifierService,
  ) { }

  ngOnInit() {
    this.isAddPermitted = this.authenticationService
      .authorizeUser(['CREATE_TAX']);
    this.isEditPermitted = this.authenticationService
      .authorizeUser(['UPDATE_TAX', 'DELETE_TAX']);

      this.initializeTable();
  }

  initializeTable(){
    this.taxService.getTaxes().subscribe((res)=>{
      this.taxes = res;
    });
  }

  deleteTax(taxId: string, index: number){
    this.accountsService.deleteTax(taxId).subscribe((res)=>{
      this.notifier.notify("success", "Tax deleted successfully");
      this.initializeTable();
    })
  }
}
