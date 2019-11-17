import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material';
import { AccountsService } from '../../accounts.service';
import { TaxAccount } from '../tax-account';
import { Tag } from 'src/app/shared/components/tag/tag';
import { Tax } from '../tax';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-create-tax-account',
  templateUrl: './create-tax-account.component.html',
  styleUrls: ['./create-tax-account.component.scss']
})
export class CreateTaxAccountComponent implements OnInit {

  taxAccount: TaxAccount = new TaxAccount();
  taxAccountForm: FormGroup;
  selectedTags: Array<Tag>=[];
  selectedTaxes: Array<Tax>=[];

  constructor(
    private accountsService: AccountsService,
    private fb: FormBuilder,
    private notifier: NotifierService,
    private dialogRef: MatDialogRef<CreateTaxAccountComponent>
  ) { 

  }

  ngOnInit() {
    this.taxAccountForm = this.fb.group({
      code: ['', [Validators.required]],
      name: ['', [Validators.required]],
      type: [],
      allowReconciliation: [],
      deprecated: []
    });
  }

  saveTaxAccount(){
    var tempTaxAccount:TaxAccount = this.taxAccountForm.value;
    if(this.taxAccount.id){
      this.taxAccount.allowReconciliation = tempTaxAccount.allowReconciliation;
      this.taxAccount.code = tempTaxAccount.code;
      this.taxAccount.name = tempTaxAccount.name;
      this.taxAccount.type = tempTaxAccount.type;
      this.taxAccount.deprecated = tempTaxAccount.deprecated;
      this.accountsService.updateTaxAccount(this.taxAccount).subscribe((res)=>{
        this.taxAccount = res;
        this.notifier.notify("success", "Tax account updated successfully");
      })
    }else{
      this.taxAccount = tempTaxAccount;
      this.accountsService.addTaxAccount(this.taxAccount).subscribe((res)=>{
        this.taxAccount = res;
        this.notifier.notify("success", "Tax account created successfully");
        this.dialogRef.close(this.taxAccount);
      })
    }
  }

  updateDefaultTags(event){
    this.taxAccount.tags = event;
  }
}
