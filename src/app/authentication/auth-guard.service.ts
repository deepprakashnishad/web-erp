import { Injectable } from '@angular/core';
import { 
	CanLoad,
	CanActivate,
	Route,
	Router,
	ActivatedRouteSnapshot,
	RouterStateSnapshot,
 } from '@angular/router'
import { AuthenticationService } from './authentication.service'

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService implements CanActivate, CanLoad{

 	constructor(
  		private authenticationService: AuthenticationService,
  		private router: Router
	) { }

  	canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean{
  		let url: string = state.url
  		let reqdAccessList = route.data.permissions
	  	if(this.authenticationService.authorizeUser(reqdAccessList)){ 
	  		return true 
	  	}

	  	this.authenticationService.redirectUrl = url
	  	this.router.navigate(['/login', {'error':['Insufficient permission. Please login as authorized user.']}])
	  	return false
  	}

  	canLoad(route: Route):boolean{
  		let url: string = `/${route.path}`;
  		let reqdAccessList = route.data.permissions
  		if(this.authenticationService.authorizeUser(reqdAccessList)){
  			return true
  		}

  		this.authenticationService.redirectUrl = url
	  	this.router.navigate(['/login', {'error':['Insufficient permission. Please login as authorized user.']}])
	  	return false
  	}
}