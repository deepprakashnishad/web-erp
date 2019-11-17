import { AuthenticationService } from '../../../authentication/authentication.service';
import { Injectable, Inject } from '@angular/core';
import { APP_CONFIG, IAppConfig } from './../../../app.config';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Address } from './address';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class AddressService {

	config: IAppConfig;
	addressUrl: string;

  constructor(
  	@Inject(APP_CONFIG) config: IAppConfig,
  	private http: HttpClient
  ) {
     this.addressUrl = config.BASE_URL + '/address';
  }

  /*httpOptions = {
	  headers: new HttpHeaders({
	    'Content-Type':  'application/json',
    	'Authorization': 'Bearer ' + this.authenticationService.getTokenOrOtherStoredData()
	  })
	};*/

  getAddress(criteria): Observable<Array<Address>> {
    return this.http.get<Address>(this.addressUrl, {
      params: criteria
    })
      .pipe(
        retry(2),
        catchError(this.handleError('Get Token', null)));
  }

  addAddress(address): Observable<Address> {
    return this.http.post<Address>(this.addressUrl, address )
    .pipe(
       retry(2),
       catchError(this.handleError('Add Address', null)));
  }

  updateAddress(address): Observable<Address> {
    console.log(address);
    return this.http.put<Address>(this.addressUrl, address)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Address', null))
      )
  }

  deleteAddress(addressId): Observable<Address> {
     return this.http.delete<Address>(this.addressUrl +'/'+ addressId)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete Address', null)));
  }

  private handleError<T> (operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      // Let the app keep running by returning an empty result.
      	console.log(error);
    	if (error instanceof ErrorEvent) {
    		return throwError('Unable to submit request. Please check your internet connection.');
    	} else {
    		return throwError(error);
    	}
    };
  }
}
