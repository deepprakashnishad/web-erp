import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router' 
import { PermissionComponent } from '../permission.component';

const permissionRoutes: Routes = [
    { 
      path: 'index',
      children:[
          {
            path: "",
            component: PermissionComponent, 
            data:{title: 'Permission'},
            outlet: "sidebar-content",
          }
        ]
    },
]

@NgModule({
  imports:[
  	RouterModule.forChild(permissionRoutes)
  ],

  exports:[
  	RouterModule
  ]
})
export class PermissionRoutingModule { }
