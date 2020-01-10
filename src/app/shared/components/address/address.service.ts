import { AuthenticationService } from '../../../authentication/authentication.service';
import { Injectable, Inject } from '@angular/core';
import { APP_CONFIG, IAppConfig } from './../../../app.config';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Address } from './address';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { Country } from './country';
import { CountryGroup } from './country-group';


@Injectable({
  providedIn: 'root'
})
export class AddressService {

	config: IAppConfig;
	addressUrl: string;
  countryUrl: string;
  countryGroupUrl: string;

  constructor(
  	@Inject(APP_CONFIG) config: IAppConfig,
  	private http: HttpClient
  ) {
     this.addressUrl = config.BASE_URL + '/address';
     this.countryUrl = this.addressUrl + '/country';
     this.countryGroupUrl = this.addressUrl+'/country-group';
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

  getCountries(criteria): Observable<Array<Country>> {
    return this.http.get<Country>(this.countryUrl, {
      params: criteria
    })
      .pipe(
        retry(2),
        catchError(this.handleError('Get Countries', null)));
  }

  addCountry(country): Observable<Country> {
    return this.http.post<Address>(this.countryUrl, country )
    .pipe(
       retry(2),
       catchError(this.handleError('Add Country', null)));
  }

  updateCountry(country): Observable<Country> {
    console.log(country);
    return this.http.put<Country>(this.countryUrl, country)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Country', null))
      )
  }

  deleteCountry(countryId): Observable<Country> {
     return this.http.delete<Country>(this.countryUrl +'/'+ countryId)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete Country', null)));
  }

  getCountryGroups(criteria): Observable<Array<CountryGroup>> {
    return this.http.get<CountryGroup>(this.countryGroupUrl, {
      params: criteria
    })
      .pipe(
        retry(2),
        catchError(this.handleError('Get Token', null)));
  }

  addCountryGroup(countrygroup): Observable<CountryGroup> {
    return this.http.post<CountryGroup>(this.countryGroupUrl, countrygroup )
    .pipe(
       retry(2),
       catchError(this.handleError('Add CountryGroup', null)));
  }

  updateCountryGroup(countrygroup): Observable<CountryGroup> {
    console.log(countrygroup);
    return this.http.put<CountryGroup>(this.countryGroupUrl, countrygroup)
      .pipe(
        retry(2),
        catchError(this.handleError('Update CountryGroup', null))
      )
  }

  deleteCountryGroup(countrygroupId): Observable<CountryGroup> {
     return this.http.delete<CountryGroup>(this.countryGroupUrl +`/${countrygroupId}`)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete CountryGroup', null)));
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
