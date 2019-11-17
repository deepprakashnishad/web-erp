import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule} from '@angular/router';
import { AccountsComponent } from './accounts.component';
import { PaymentTermsComponent } from './payment-terms/payment-terms.component';
import {CreatePaymentTermComponent} from './payment-terms/create-payment-term/create-payment-term.component';
import { CreateTaxComponent } from './tax/create-tax/create-tax.component';
import { TaxComponent } from './tax/tax.component';

const accountRoutes: Routes = [
	{ 
		path: 'index',
	 	children: [
	 		{
		 		path: "",
				component: AccountsComponent, 
				data:{title: 'Accounts'}, 
				outlet: "sidebar-content" 
			}
	 	], 
	},
	{
		path: 'payment-terms',
		children:[
			{
				path: "",
				component: PaymentTermsComponent,
				data:{title: 'Payment Terms'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'payment-terms/create',
		children:[
			{
				path: "",
				component: CreatePaymentTermComponent,
				data:{title: 'Create Payment Terms'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'payment-terms/update/:id',
		children:[
			{
				path: "",
				component: CreatePaymentTermComponent,
				data:{title: 'UpdateCreate Payment Terms'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'taxes',
		children:[
			{
				path: "",
				component: TaxComponent,
				data:{title: 'Taxes'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'taxes/create',
		children:[
			{
				path: "",
				component: CreateTaxComponent,
				data:{title: 'Create Tax'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'taxes/update/:id',
		children:[
			{
				path: "",
				component: CreateTaxComponent,
				data:{title: 'Update Tax'},
				outlet: "sidebar-content",
			}
		]
	},
]

@NgModule({
  imports:[
  	RouterModule.forChild(accountRoutes)
  ],

  exports:[
  	RouterModule
  ]
})

export class AccountsRoutingModule { }
