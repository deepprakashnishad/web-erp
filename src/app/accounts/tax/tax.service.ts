import { Injectable, Inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { Tax } from './tax';
import { NotifierService } from 'angular-notifier';

@Injectable({
  providedIn: 'root'
})
export class TaxService {

	taxUrl: string;
  taxTreeUrl: string;

  constructor(
    private http: HttpClient,
    private notifier: NotifierService
  ) {
     this.taxUrl = environment.baseurl + '/tax';
  }

  getTaxes(criteria?: any): Observable<Array<Tax>> {
  	return this.http.get<Tax>(this.taxUrl, {
      params: criteria
    })
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  addTax(tax): Observable<Tax> {
    return this.http.post<Tax>(this.taxUrl, tax)
    .pipe(
       catchError(this.handleError('Add Tax', null)));
  }

  updateTax(tax): Observable<Tax> {
    return this.http.put<Tax>(this.taxUrl, tax)
      .pipe(
        catchError(this.handleError('Update Tax', null))
      )
  }

  deleteTax(taxId): Observable<Tax> {
     return this.http.delete<Tax>(this.taxUrl +'/'+ taxId)
    .pipe(
       catchError(this.handleError('Delete Tax', null)));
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
