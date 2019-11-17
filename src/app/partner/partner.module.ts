import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './../material.module'
import { PartnerRoutingModule } from './partner-routing.module';
import { FlexLayoutModule } from "@angular/flex-layout";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { SharedModule } from './../shared/shared.module';
import { PersonModule } from './../person/person.module';

import { PartnerService } from "./partner.service";

import { PartnerComponent } from './partner.component';
import { CreatePartnerComponent } from './create-partner/create-partner.component';
import {PartnerSearchComponent} from './partner-search/partner-search.component';


@NgModule({
  declarations: [
  	PartnerComponent, 
  	CreatePartnerComponent,
    PartnerSearchComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PartnerRoutingModule,
    MaterialModule,
    SharedModule,
    PersonModule,
	  FlexLayoutModule    
  ],
  providers: [ PartnerService ],
  exports: [PartnerSearchComponent]
})
export class PartnerModule { }
