import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { MaterialModule } from '../material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PermissionComponent } from './permission.component';
import { ViewPermissionsComponent } from './view-permissions/view-permissions.component';
import { AssignRevokePermissionsComponent } from './assign-revoke-permissions/assign-revoke-permissions.component';
import { AddEditPermissionComponent } from './add-edit-permission/add-edit-permission.component';
import { PermissionService } from './permission.service';
import { PermissionRoutingModule } from './permission-routing/permission-routing.module';
import { FlexLayoutModule } from "@angular/flex-layout";

@NgModule({
  declarations: [
  	PermissionComponent, 
  	ViewPermissionsComponent, 
  	AssignRevokePermissionsComponent, 
  	AddEditPermissionComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    FlexLayoutModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    PermissionRoutingModule
  ],
  providers:[PermissionService],
  exports: [AssignRevokePermissionsComponent, ViewPermissionsComponent],
  entryComponents: [AddEditPermissionComponent]
})
export class PermissionModule { }
