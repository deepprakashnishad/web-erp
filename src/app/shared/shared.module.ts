import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './../material.module';
import {NgxPrintModule} from 'ngx-print';
import { ListTransferComponent } from './list-transfer/list-transfer.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { CapitalizeDirective } from './../directives/capitalize.directive';
import { MyFilterPipe } from './pipes/my-filter.pipe';
import { CapitalizeFirstLetterDirective } from '../directives/capitalize-first-letter.directive';
import { MustSelectOptionDirective } from '../directives/validators/must-select-option.directive';
import { SafePipe } from './pipes/safe.pipe';
import { SafeHtmlPipe } from './pipes/safe-html.pipe';
import { PaginationComponent } from './pagination/pagination.component';
import { LayoutModule } from '@angular/cdk/layout';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { FlexLayoutModule } from "@angular/flex-layout";
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router';
import { AddressComponent } from './components/address/address.component';
import { CreateAddressComponent } from './components/address/create-address/create-address.component';
import { PaymentTermsSearchComponent } from './../accounts/payment-terms/payment-terms-search/payment-terms-search.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { ProgressSpinnerComponent } from './components/progress-spinner/progress-spinner/progress-spinner.component';
import { TagComponent } from './components/tag/tag.component';
import { TagChipInputComponent } from './components/tag/tag-chip-input/tag-chip-input.component';
import { CreateTagComponent } from './components/tag/create-tag/create-tag.component';
import { AddEditCountryComponent } from './components/address/add-edit-country/add-edit-country.component';
import { AddEditCountryGroupComponent } from './components/address/add-edit-country-group/add-edit-country-group.component';
import { SearchCountryComponent } from './components/address/search-country/search-country.component';
import { SearchCountryGroupComponent } from './components/address/search-country-group/search-country-group.component';
import { CountryChipInputComponent } from './components/address/country-chip-input/country-chip-input.component';
import { CurrencyComponent } from './components/currency/currency.component';

@NgModule({
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    LayoutModule,
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatIconModule,
    MatListModule,
    FlexLayoutModule,
    RouterModule,
    NgxPrintModule
  ],
  declarations: [
  	ListTransferComponent,
  	CapitalizeDirective,
  	MyFilterPipe,
  	CapitalizeFirstLetterDirective,
    MustSelectOptionDirective,
    SafePipe,
    SafeHtmlPipe,
    PaginationComponent,
    AddressComponent,
    CreateAddressComponent,
    PaymentTermsSearchComponent,
    ConfirmDialogComponent,
    ProgressSpinnerComponent,
    TagComponent,
    TagChipInputComponent,
    CreateTagComponent,
    AddEditCountryComponent,
    AddEditCountryGroupComponent,
    SearchCountryComponent,
    SearchCountryGroupComponent,
    CountryChipInputComponent,
    CurrencyComponent
  ],
  exports: [
    NgxPrintModule,
    ListTransferComponent, 
    CapitalizeDirective,  
    CapitalizeFirstLetterDirective,
    MyFilterPipe,
    MustSelectOptionDirective,
    SafePipe,
    SafeHtmlPipe,
    PaginationComponent,
    AddressComponent,
    CreateAddressComponent,
    PaymentTermsSearchComponent,
    ConfirmDialogComponent,
    TagChipInputComponent,
    SearchCountryComponent,
    SearchCountryGroupComponent,
    CurrencyComponent
  ],
  entryComponents: [
    CreateAddressComponent,
    ConfirmDialogComponent,
    TagComponent,
    CreateTagComponent,
    AddEditCountryComponent,
    AddEditCountryGroupComponent
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SharedModule { }
