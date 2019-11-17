import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Routes, RouterModule } from '@angular/router'
import {AuthGuardService} from '../../authentication/auth-guard.service'
import { CanDeactivateGuardService } from '../../authentication/can-deactivate-guard.service'
import { RoleComponent } from './../role.component'

const roleRoutes: Routes = [
	{ 
    path: 'index',
    children:[
        {
          path: "",
          component: RoleComponent, 
          data:{title: 'Resource'},
          outlet: "sidebar-content",
        }
      ]
  },
]

@NgModule({
  imports:[
  	RouterModule.forChild(roleRoutes)
  ],

  exports:[
  	RouterModule
  ]
})
export class RoleRoutingModule { }
