import { Injectable, Inject } from '@angular/core';
import { APP_CONFIG, IAppConfig } from '../app.config';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Role } from './role';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { NotifierService } from 'angular-notifier';

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  config: IAppConfig;
	roleUrl: string;

  constructor(
  	@Inject(APP_CONFIG) config: IAppConfig,
    private http: HttpClient,
    private notifier: NotifierService
  ) {
     this.roleUrl = config.BASE_URL + '/role';
  }

  getRoles(): Observable<Array<Role>> {
  	return this.http.get<Role>(this.roleUrl)
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  addRole(role): Observable<Role> {
    return this.http.post<Role>(this.roleUrl, role)
    .pipe(
       catchError(this.handleError('Add Role', null)));
  }

  updateRole(role): Observable<Role> {
    return this.http.put<Role>(this.roleUrl, role)
      .pipe(
        catchError(this.handleError('Update Role', null))
      )
  }

  updateRolePermissions(role): Observable<Role> {
    return this.http.put<Role>(this.roleUrl+"/updatePermissionCollection", role)
      .pipe(
        catchError(this.handleError('Update role permission collection', null))
      )
  }

  deleteRole(roleId): Observable<Role> {
     return this.http.delete<Role>(this.roleUrl +'/'+ roleId)
    .pipe(
       catchError(this.handleError('Delete Role', null)));
  }

  private handleError<T> (operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      // Let the app keep running by returning an empty result.
    	if (error instanceof ErrorEvent) {
        this.notifier.notify("danger", "Unable to submit request. Please check your internet connection.");
    		return throwError('Unable to submit request. Please check your internet connection.');
    	} else {
        this.notifier.notify("error", error.error.msg);
    		return throwError(error);
    	}
    };
  }
}
