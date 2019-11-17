import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule} from '@angular/router';

import { BankComponent } from './bank.component';
import {AddAccountComponent} from './add-account/add-account.component';
import { CreateBankComponent } from './create-bank/create-bank.component';
import { ListBankAccountComponent } from './list-bank-account/list-bank-account.component';

const bankRoutes: Routes = [
	{ 
		path: 'index',
		children:[
			{
				path: "",
				component: BankComponent, 
				data:{title: 'Bank'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'create',
		children:[
			{
				path: "",
				component: CreateBankComponent,
				data:{title: 'Create Bank'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'update/:ifsc',
		children:[
			{
				path: "",
				component: CreateBankComponent,
				data:{title: 'Update Bank'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'list-bank-accounts/:accountUserType/:accountUserId',
		children:[
			{
				path:"",
				component: ListBankAccountComponent,
				data: {title: "List Bank Account"},
				outlet: "sidebar-content"
			}
		]
	},
	{
		path: 'add-account/:accountUserType/:accountUserId',
		children:[
			{
				path:"",
				component: AddAccountComponent,
				data: {title: "Add Account"},
				outlet: "sidebar-content"
			}
		]
	},
	{
		path: 'edit-account/:accountUserType/:accountUserId/:id',
		children:[
			{
				path:"",
				component: AddAccountComponent,
				data: {title: "Add Account"},
				outlet: "sidebar-content"
			}
		]
	}
	
]

@NgModule({
  imports:[
  	RouterModule.forChild(bankRoutes)
  ],

  exports:[
  	RouterModule
  ]
})

export class BankRoutingModule { }
