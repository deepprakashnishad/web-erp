import { 
	Component, 
	OnInit, 
	Input, 
	Output, 
	EventEmitter, 
	OnChanges, 
	SimpleChange 
} from '@angular/core';
import { MatSnackBar } from '@angular/material';
import {CdkDragDrop, moveItemInArray, transferArrayItem} from '@angular/cdk/drag-drop';
import { PermissionService } from '../permission.service';
import { Permission } from '../permission';

@Component({
  selector: 'app-assign-revoke-permissions',
  templateUrl: './assign-revoke-permissions.component.html',
  styleUrls: ['./assign-revoke-permissions.component.scss']
})
export class AssignRevokePermissionsComponent implements OnInit {

	private testStr: string
	@Input() grantedPermissions: Array<Permission>;
	@Output() grantedPermissionModified = new EventEmitter<Array<Permission>>();
	restrictedPermissions: Array<Permission> = []
  completePermissionList: Array<Permission>
  selectedGrantPermissionList: Array<any> = []
  selectedRevokePermissionList: Array<any> = []

  	updateRestrictedPermissions(){
  		const grantedPermissionIds = this.grantedPermissions.map(el=>el.id);

  		if(this.completePermissionList !== undefined){
  			this.restrictedPermissions = this.completePermissionList.filter(
		        (el) => {
		          return !grantedPermissionIds.includes(el.id);
		        }
		    );
  		}
  	}

  	ngOnChanges(changes: {[propKey: string]: SimpleChange}) {
		this.updateRestrictedPermissions();
		console.log(changes);  
  	}

  	constructor(
  		private permissionService: PermissionService,
  		private snackBar: MatSnackBar,
  	) { 
  	}

  	ngOnInit() {
		  console.log("I am here");
  		this.permissionService.getPermissions()
	  	.subscribe((res)=>{
	  		this.completePermissionList = res;
	  		let grantedPermissionIds = this.grantedPermissions.map(el => el.id);
			this.updateRestrictedPermissions();	  	
	  	});
  	}

  	drop(event: CdkDragDrop<Permission[]>) {
	    if (event.previousContainer === event.container) {
	      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
	    } else {
	      transferArrayItem(event.previousContainer.data,
	                        event.container.data,
	                        event.previousIndex,
	                        event.currentIndex);
	      this.notifyGrantedPermissionsModified();
	    }
	  }

  	revokeAllPermissions(){
	    this.grantedPermissions = [];
	    this.restrictedPermissions = this.completePermissionList;
	    this.notifyGrantedPermissionsModified();
	}

  grantAllPermissions(){
    this.grantedPermissions = this.completePermissionList;
    this.restrictedPermissions = [];
    this.notifyGrantedPermissionsModified();
  }

  grantPermissions(){
    for(let i=0;i<this.selectedGrantPermissionList.length;i++){
      const permission = this.selectedGrantPermissionList[i].value;
      this.restrictedPermissions.splice(this.restrictedPermissions.indexOf(permission),1);
      this.grantedPermissions.push(permission);
    }
    this.notifyGrantedPermissionsModified();
  }

  revokePermissions(){
    for(let i=0;i<this.selectedRevokePermissionList.length;i++){
      const permission = this.selectedRevokePermissionList[i].value;
      this.grantedPermissions.splice(this.grantedPermissions.indexOf(permission),1);
      this.restrictedPermissions.push(permission);
    }
    this.notifyGrantedPermissionsModified(); 
  }

  onGrantPermissionChange($event, selectedPermissions){
  	this.selectedGrantPermissionList = selectedPermissions;
  }

  onRevokePermissionChange($event, selectedPermissions){
  	this.selectedRevokePermissionList = selectedPermissions;
  }

  notifyGrantedPermissionsModified(){
    this.grantedPermissionModified.emit(this.grantedPermissions);
  }
}
