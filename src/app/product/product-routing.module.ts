import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule} from '@angular/router';
import { ProductComponent } from './product.component';
import {CreateProductComponent} from './create-product/create-product.component';
import { BrandComponent } from './brand/brand.component';
import { FacetComponent } from './facet/facet.component';
import { CategoryComponent } from './category/category.component';
import { CanDeactivateGuardService } from './../authentication/can-deactivate-guard.service';
import { AuthGuardService } from './../authentication/auth-guard.service';

const productRoutes: Routes = [
	{ 
		path: 'index',
	 	children: [
	 		{
		 		path: "",
				component: ProductComponent, 
				data:{title: 'Products'}, 
				outlet: "sidebar-content" 
			}
	 	], 
	},
	{
		path: 'category',
		children: [
			{
				path:"",
				component: CategoryComponent,
				outlet: "sidebar-content",
				canActivate: [AuthGuardService], 
				data: { title: 'Category', permissions: ['CREATE_CATEGORY', 'UPDATE_CATEGORY', 'DELETE_CATEGORY']}		
			}
		]
	},
	{
		path: 'create',
		children:[
			{
				path: "",
				component: CreateProductComponent,
				data:{title: 'Create Products'},
				outlet: "sidebar-content",
			}
		]
	},
	{
		path: 'update/:id',
		children:[
			{
				path: "",
				component: CreateProductComponent,
				data:{title: 'Update Products'},
				outlet: "sidebar-content",
			}
		]
	},

	{
		path: 'brand', 
		component: BrandComponent,
		canActivate: [AuthGuardService], 
    	canDeactivate:[CanDeactivateGuardService],
		data: { title: 'Brands', permissions: ['CREATE_BRAND', 'UPDATE_BRAND', 'DELETE_BRAND']}
	},

	{
		path: 'facet', 
		component: FacetComponent,
		canActivate: [AuthGuardService], 
    	canDeactivate:[CanDeactivateGuardService],
		data: { title: 'Attributes', permissions: ['CREATE_FACET', 'UPDATE_FACET', 'DELETE_FACET']}
	},
]

@NgModule({
  imports:[
  	RouterModule.forChild(productRoutes)
  ],

  exports:[
  	RouterModule
  ]
})

export class ProductRoutingModule { }
