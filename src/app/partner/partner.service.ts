import { AuthenticationService } from '../authentication/authentication.service';
import { Injectable, Inject } from '@angular/core';
import { APP_CONFIG, IAppConfig } from '../app.config';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Partner } from './partner';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { NotifierService } from 'angular-notifier';


@Injectable({
  providedIn: 'root'
})
export class PartnerService {

	config: IAppConfig;
	partnerUrl: string;

  constructor(
  	@Inject(APP_CONFIG) config: IAppConfig,
    private http: HttpClient,
    private notifier: NotifierService
  ) {
     this.partnerUrl = config.BASE_URL + '/partner';
  }

  /*httpOptions = {
	  headers: new HttpHeaders({
	    'Content-Type':  'application/json',
    	'Authorization': 'Bearer ' + this.authenticationService.getTokenOrOtherStoredData()
	  })
	};*/

  getPartner(criteria): Observable<Array<Partner>> {
    return this.http.get<Partner>(this.partnerUrl, {
      params: criteria
    })
      .pipe(
        retry(2),
        catchError(this.handleError('Get Token', null)));
  }

  getPartners(criteria): Observable<Array<Partner>> {
  	return this.http.get<Partner>(this.partnerUrl, {
      params: criteria
    })
  		.pipe(
  			retry(2),
  			catchError(this.handleError('Get Token', null))
      );
  }

  addPartner(partner): Observable<Partner> {
    return this.http.post<Partner>(this.partnerUrl, partner )
    .pipe(
       retry(2),
       catchError(this.handleError('Add Partner', null)));
  }

  updatePartner(partner): Observable<Partner> {
    console.log(partner);
    return this.http.put<Partner>(this.partnerUrl, partner)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Partner', null))
      )
  }

  deletePartner(partnerId): Observable<Partner> {
     return this.http.delete<Partner>(this.partnerUrl +'/'+ partnerId)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete Partner', null)));
  }

  private handleError<T> (operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      // Let the app keep running by returning an empty result.
      	console.log(error);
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
