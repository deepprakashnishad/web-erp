import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule} from '@angular/router';

import { PartnerComponent } from './partner.component';
import { CreatePartnerComponent } from './create-partner/create-partner.component';

const partnerRoutes: Routes = [
	{ 
		path: 'index',
		children:[
			{
				path: "",
				component: PartnerComponent, 
				data:{title: 'Partner'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'create',
		children:[
			{
				path: "",
				component: CreatePartnerComponent,
				data:{title: 'Create Partner'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'update/:id',
		children:[
			{
				path: "",
				component: CreatePartnerComponent,
				data:{title: 'Update Partner'},
				outlet: "sidebar-content",
			}
		]
	}
	
]

@NgModule({
  imports:[
  	RouterModule.forChild(partnerRoutes)
  ],

  exports:[
  	RouterModule
  ]
})

export class PartnerRoutingModule { }
