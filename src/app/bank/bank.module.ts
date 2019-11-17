import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BankComponent } from './bank.component';
import { CreateBankComponent } from './create-bank/create-bank.component';
import { BankSearchComponent } from './bank-search/bank-search.component';
import { AddAccountComponent } from './add-account/add-account.component';
import { BankRoutingModule } from './bank-routing.module';
import { MaterialModule } from './../material.module'
import { FlexLayoutModule } from "@angular/flex-layout";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { PartnerModule } from './../partner/partner.module';
import { BankService } from './bank.service';
import { ListBankAccountComponent } from './list-bank-account/list-bank-account.component';


@NgModule({
  declarations: [
    BankComponent, 
    CreateBankComponent, 
    BankSearchComponent, 
    AddAccountComponent, ListBankAccountComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    BankRoutingModule,
    MaterialModule,
    PartnerModule,
	  FlexLayoutModule
  ],
  providers: [ BankService ]
})
export class BankModule { }
