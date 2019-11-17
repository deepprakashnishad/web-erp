import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Routes, RouterModule } from '@angular/router'
import {AuthGuardService} from '../../authentication/auth-guard.service'
import { CanDeactivateGuardService } from '../../authentication/can-deactivate-guard.service'
import { PersonComponent } from './../person.component'

const personRoutes: Routes = [
	{ 
    path: 'index',
    children:[
        {
          path: "",
          component: PersonComponent, 
          data:{title: 'Resource'},
          outlet: "sidebar-content",
        }
      ]
  },
]

@NgModule({
  imports:[
  	RouterModule.forChild(personRoutes)
  ],

  exports:[
  	RouterModule
  ]
})
export class PersonRoutingModule { }
