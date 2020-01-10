import { NgModule } from '@angular/core';
import { Routes, RouterModule} from '@angular/router';

import { InvoiceListComponent } from './invoice-list/invoice-list.component';
import { CreateInvoiceComponent } from './create-invoice/create-invoice.component';

const invoiceRoutes: Routes = [
	{
		path:"",
		redirectTo: "index/"
	},
	{ 
		path: 'index',
		redirectTo: "index/"
	},
	{ 
		path: 'index/:invoiceFor',
		children:[
			{
				path: "",
				component: InvoiceListComponent, 
				data:{title: 'Invoices'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'create/:invoiceFor',
		children:[
			{
				path: "",
				component: CreateInvoiceComponent,
				data:{title: 'Create Invoice'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'update/:id',
		children:[
			{
				path: "",
				component: CreateInvoiceComponent,
				data:{title: 'Update Invoice'},
				outlet: "sidebar-content",
			}
		]
	}
	
]

@NgModule({
  imports:[
  	RouterModule.forChild(invoiceRoutes)
  ],

  exports:[
  	RouterModule
  ]
})

export class InvoiceRoutingModule { }
