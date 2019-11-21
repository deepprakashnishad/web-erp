import { NgModule } from '@angular/core';
import { APP_BASE_HREF } from '@angular/common';
import { Routes, RouterModule, PreloadAllModules} from '@angular/router';
import {AuthGuardService} from './authentication/auth-guard.service';
import { CanDeactivateGuardService } from './authentication/can-deactivate-guard.service';
import {DashboardComponent} from './dashboard/dashboard.component';
import {LoginComponent} from './core/components/login/login.component';
import {PageNotFoundComponent} from './core/components/page-not-found/page-not-found.component';
import {HomeComponent} from './home/home.component';

const routes: Routes = [

	{path: '', component: HomeComponent, data:{title: 'Home', isSidenav: false}},	

	{path: 'dashboard', component: DashboardComponent, data: {title: 'My Profile'}},

	{path: 'login', component: LoginComponent, data: {title: 'Login/Sign Up', isSidenav: false}},

	{path: 'partner', loadChildren: './partner/partner.module#PartnerModule', data:{title: 'Partner'}},

	{path: 'product', loadChildren: './product/product.module#ProductModule', data:{title: 'Product'}},

	{path: 'bank', loadChildren: './bank/bank.module#BankModule', data:{title: 'Bank'}},

	{
		path: 'accounts', 
		loadChildren: ()=>import('./accounts/accounts.module').then(m=>m.AccountsModule), 
		canLoad: [AuthGuardService],
		data:{title: 'Accounts Dashboard', permissions: ['UPDATE_ACCOUNTS_CONFIG']}
	},

	{
		path: 'invoice', 
		loadChildren: ()=>import('./invoice/invoice.module').then(m=>m.InvoiceModule), 
		canLoad: [AuthGuardService],
		data:{title: 'Invoice Dashboard', permissions: ['CREATE_EDIT_INVOICE']}
	},

	{path: 'resource', loadChildren: './permission/permission.module#PermissionModule', canLoad: [AuthGuardService],
		data:{title: 'Resource', permissions: ['CREATE_PERMISSION', 'UPDATE_PERMISSION', 'DELETE_PERMISSION']}},	

	{path: 'person', loadChildren: './person/person.module#PersonModule', canLoad: [AuthGuardService],
		data:{title: 'Person', permissions: ['CREATE_PERSON', 'UPDATE_PERSON', 'DELETE_PERSON']}},

	{path:'role', loadChildren: './role/role.module#RoleModule', canLoad:[AuthGuardService],
		data: { title: 'Role', permissions: ['CREATE_ROLE', 'UPDATE_ROLE', 'DELETE_ROLE']}},

	{path: '**', component: PageNotFoundComponent, data: {title: 'Page Not Found'}},
];

@NgModule({
  exports: [RouterModule],
  imports: [RouterModule.forRoot(
  	routes, 
  	{
  		enableTracing: false,
  		preloadingStrategy: PreloadAllModules
  	}
  )],
  providers: [CanDeactivateGuardService,{provide: APP_BASE_HREF, useValue: '/'}]
})
export class AppRoutingModule { }
