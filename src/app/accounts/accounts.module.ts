import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './../material.module'
import { FlexLayoutModule } from "@angular/flex-layout";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { AccountsRoutingModule } from './accounts-routing.module';
import { AccountsComponent } from './accounts.component';
import { PaymentTermsComponent } from './payment-terms/payment-terms.component';

import { AccountsService } from './accounts.service';
import { CreatePaymentTermComponent } from './payment-terms/create-payment-term/create-payment-term.component';
import { CreatePaymentTermLineComponent } from './payment-terms/create-payment-term-line/create-payment-term-line.component';
import { TaxComponent } from './tax/tax.component';
import { CreateTaxComponent } from './tax/create-tax/create-tax.component';
import { TaxService } from './tax/tax.service';
import { CreateTaxAccountComponent } from './tax/create-tax-account/create-tax-account.component';
import { SearchTaxAccountComponent } from './tax/search-tax-account/search-tax-account.component';
import { ListTaxAccountComponent } from './tax/list-tax-account/list-tax-account.component';
import { TaxChipInputComponent } from './tax/tax-chip-input/tax-chip-input.component';
import { SharedModule } from '../shared/shared.module';
import { SearchTaxGroupComponent } from './tax/search-tax-group/search-tax-group.component';
import { CreateTaxGroupComponent } from './tax/create-tax-group/create-tax-group.component';



@NgModule({
  declarations: [
  	AccountsComponent, 
  	PaymentTermsComponent, 
    CreatePaymentTermComponent, 
    CreatePaymentTermLineComponent, 
    TaxComponent, 
    CreateTaxComponent, 
    CreateTaxAccountComponent,
    SearchTaxAccountComponent,
    ListTaxAccountComponent,
    TaxChipInputComponent,
    SearchTaxGroupComponent,
    CreateTaxGroupComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    FlexLayoutModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    AccountsRoutingModule
  ],
  providers:[AccountsService, TaxService],
  exports:[
    SearchTaxAccountComponent,
    TaxChipInputComponent
  ],
  entryComponents:[
    CreatePaymentTermLineComponent, 
    CreateTaxComponent, 
    CreateTaxAccountComponent, 
    ListTaxAccountComponent,
    CreateTaxGroupComponent
  ],
})
export class AccountsModule { }
