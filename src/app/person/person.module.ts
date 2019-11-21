import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { MaterialModule } from '../material.module'
import {APP_CONFIG, AppConfig} from '../app.config';
import {PersonRoutingModule} from './person-routing/person-routing.module';
import { PermissionModule } from '../permission/permission.module';
import { FlexLayoutModule } from "@angular/flex-layout";
import {SharedModule} from './../shared/shared.module';
import { PersonComponent } from './person.component';
import { PersonSearchComponent} from './person-search/person-search.component';
import {PersonService} from './person.service';
import { PersonAddEditComponent } from './person-add-edit/person-add-edit.component';
import { TeamSearchComponent } from './team-search/team-search.component';
import { TeamAddEditComponent } from './team-add-edit/team-add-edit.component';

@NgModule({
  declarations: [
    PersonComponent, 
    PersonAddEditComponent, 
    PersonSearchComponent,
    TeamSearchComponent,
    TeamAddEditComponent
  ],
  imports: [
    CommonModule,
    PersonRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    PermissionModule,
    SharedModule,
    FlexLayoutModule
  ],
  entryComponents:[PersonAddEditComponent, TeamAddEditComponent],
  providers:[PersonService],
  exports: [PersonSearchComponent, TeamSearchComponent]
})
export class PersonModule { }
