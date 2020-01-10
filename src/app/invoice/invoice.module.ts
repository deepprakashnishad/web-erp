import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './../material.module'
import { InvoiceRoutingModule } from './invoice-routing.module';
import { FlexLayoutModule } from "@angular/flex-layout";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { SharedModule } from './../shared/shared.module';
import { PersonModule } from './../person/person.module';

import { InvoiceService } from "./invoice.service";


import { CreateInvoiceComponent } from './create-invoice/create-invoice.component';
import { InvoiceListComponent } from './invoice-list/invoice-list.component';
import { AccountsModule } from '../accounts/accounts.module';
import { PartnerSearchComponent } from '../partner/partner-search/partner-search.component';
import { PartnerModule } from '../partner/partner.module';
import { InvoiceLineComponent } from './invoice-line/invoice-line.component';
import { CreateInvoiceLineComponent } from './invoice-line/create-invoice-line/create-invoice-line.component';
import { ProductModule } from '../product/product.module';
import { RefundInvoiceComponent } from './refund-invoice/refund-invoice.component';

@NgModule({
  declarations: [
  	InvoiceListComponent,
    CreateInvoiceComponent,
    InvoiceLineComponent,
    CreateInvoiceLineComponent,
    RefundInvoiceComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    InvoiceRoutingModule,
    MaterialModule,
    SharedModule,
    PartnerModule,
    AccountsModule,
    ProductModule,
    PersonModule,
	  FlexLayoutModule    
  ],
  providers: [ InvoiceService ],
  exports: [],
  entryComponents:[CreateInvoiceLineComponent, RefundInvoiceComponent]
})
export class InvoiceModule { }
