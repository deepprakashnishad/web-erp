import { Component, OnInit, Input } from '@angular/core';
import { MatDialog, MatDialogRef, MatSnackBar } from '@angular/material';
import { Permission } from '../permission';
import { PermissionService } from '../permission.service';
import { AddEditPermissionComponent } from '../add-edit-permission/add-edit-permission.component';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-view-permissions',
  templateUrl: './view-permissions.component.html',
  styleUrls: ['./view-permissions.component.scss']
})
export class ViewPermissionsComponent implements OnInit {

	@Input() permissions: Array<Permission>;
	@Input() isEditPermitted: boolean = false;

	filterStr:string = '';

  constructor(
    private dialog: MatDialog,
    private notifier: NotifierService,
    private permissionService: PermissionService
  ) { }

  ngOnInit() {
  }

  openAddEditPermissionDialog(permission, index){
  	const dialogRef = this.dialog.open(AddEditPermissionComponent, {
      data: {
        permission: permission
      }
    });

  	dialogRef.afterClosed().subscribe((result) => {
      if(result){
        console.log(result);
        this.permissions[index]=result.permission;
        this.notifier.notify("success", "Permission updated successfully");
      }
    });
  }

  deletePermission(permission, index){
    this.permissionService.deletePermission(permission.id)
    .subscribe(permission=>{
      this.permissions.splice(index, 1);
      this.notifier.notify("success", "Permission deleted successfully");
    })
  }
}
