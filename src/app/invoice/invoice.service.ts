import { AuthenticationService } from '../authentication/authentication.service';
import { Injectable, Inject } from '@angular/core';
import { APP_CONFIG, IAppConfig } from '../app.config';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Invoice } from './invoice';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { NotifierService } from 'angular-notifier';


@Injectable({
  providedIn: 'root'
})
export class InvoiceService {

	config: IAppConfig;
	invoiceUrl: string;

  constructor(
  	@Inject(APP_CONFIG) config: IAppConfig,
    private http: HttpClient,
    private notifier: NotifierService
  ) {
     this.invoiceUrl = config.BASE_URL + '/invoice';
  }

  getInvoicesByCriteria(criteria): Observable<Array<Invoice>> {
    return this.http.get<Invoice>(this.invoiceUrl, {
      params: criteria
    })
      .pipe(
        retry(2),
        catchError(this.handleError('Get Token', null)));
  }

  getInvoices(): Observable<Array<Invoice>> {
  	return this.http.get<Invoice>(this.invoiceUrl)
  		.pipe(
  			retry(2),
  			catchError(this.handleError('Get Token', null))
      );
  }

  addInvoice(invoice): Observable<Invoice> {
    return this.http.post<Invoice>(this.invoiceUrl, invoice )
    .pipe(
       retry(2),
       catchError(this.handleError('Add Invoice', null)));
  }

  updateInvoice(invoice): Observable<Invoice> {
    return this.http.put<Invoice>(this.invoiceUrl, invoice)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Invoice', null))
      )
  }

  deleteInvoice(invoiceId): Observable<Invoice> {
     return this.http.delete<Invoice>(this.invoiceUrl +'/'+ invoiceId)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete Invoice', null)));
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
