import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoleComponent } from './role.component';
import { RoleService } from './role.service';
import { RoleRoutingModule } from './role-routing/role-routing.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { MaterialModule } from '../material.module'
import {APP_CONFIG, AppConfig} from '../app.config';
import { DialogsModule } from './../dialogs/dialogs.module';
import { SharedModule } from './../shared/shared.module';
import { PermissionModule } from '../permission/permission.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    RoleRoutingModule,
    DialogsModule,
    SharedModule,
    PermissionModule
  ],
  declarations: [
    RoleComponent
  ],
  providers: [ RoleService ]
})

export class RoleModule { }
