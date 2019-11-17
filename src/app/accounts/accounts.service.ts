import { AuthenticationService } from '../authentication/authentication.service';
import { Injectable, Inject } from '@angular/core';
import { APP_CONFIG, IAppConfig } from '../app.config';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { PaymentTerm } from './payment-terms/payment-term';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { Tax } from './tax/tax';
import { TaxAccount } from './tax/tax-account';
import { TaxGroup } from './tax/tax-group';
import { NotifierService } from 'angular-notifier';


@Injectable({
  providedIn: 'root'
})
export class AccountsService {

	private config: IAppConfig;
  private accountUrl: string;
  private taxUrl: string;
  private taxAccountUrl: string;
  private taxGroupUrl: string;

  constructor(
  	@Inject(APP_CONFIG) config: IAppConfig,
    private http: HttpClient,
    private notifier: NotifierService
  ) {
     this.accountUrl = config.BASE_URL + '/accounts';
     this.taxUrl = this.accountUrl + '/Tax';
     this.taxAccountUrl = this.accountUrl + '/tax-accounts';
     this.taxGroupUrl = this.accountUrl + '/tax-groups';
  }

  getPaymentTerms(criteria?: any): Observable<Array<PaymentTerm>> {
  	return this.http.get<PaymentTerm>(this.accountUrl+'/PaymentTerms', {
      params: criteria
    })
  		.pipe(
  			retry(2),
  			catchError(this.handleError('Get Token', null))
      );
  }

  addPaymentTerm(paymentTerm): Observable<PaymentTerm> {
    return this.http.post<PaymentTerm>(this.accountUrl+'/PaymentTerms', paymentTerm)
      .pipe(
        retry(2),
        catchError(this.handleError('Update PaymentTerm', null))
      )
  }

  updatePaymentTerm(paymentTerm): Observable<PaymentTerm> {
    return this.http.put<PaymentTerm>(this.accountUrl+'/PaymentTerms', paymentTerm)
      .pipe(
        retry(2),
        catchError(this.handleError('Update PaymentTerm', null))
      )
  }

  deletePaymentTerm(paymentTermId): Observable<Account> {
     return this.http.delete<PaymentTerm>(this.accountUrl +'/PaymentTerms/'+ paymentTermId)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete Payment Term', null)));
  }

  getTaxes(criteria?: any): Observable<Array<Tax>> {
  	return this.http.get<PaymentTerm>(this.taxUrl, {
      params: criteria
    })
  		.pipe(
  			retry(2),
  			catchError(this.handleError('Get Token', null))
      );
  }

  addTax(tax): Observable<Tax> {
    return this.http.post<Tax>(this.taxUrl, tax)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Tax', null))
      )
  }

  updateTax(tax): Observable<Tax> {
    return this.http.put<Tax>(this.taxUrl, tax)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Tax', null))
      )
  }

  deleteTax(taxId): Observable<Tax> {
     return this.http.delete<Tax>(this.taxUrl +'/'+ taxId)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete Tax', null)));
  }

  getTaxAccounts(criteria?: any): Observable<Array<TaxAccount>> {
  	return this.http.get<TaxAccount>(this.taxAccountUrl, {
      params: criteria
    })
  		.pipe(
  			retry(2),
  			catchError(this.handleError('Get Token', null))
      );
  }

  addTaxAccount(taxAccount): Observable<TaxAccount> {
    return this.http.post<TaxAccount>(this.taxAccountUrl, taxAccount)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Tax', null))
      )
  }

  updateTaxAccount(taxAccount): Observable<TaxAccount> {
    return this.http.put<TaxAccount>(this.taxAccountUrl, taxAccount)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Tax', null))
      )
  }

  deleteTaxAccount(taxAccountId): Observable<TaxAccount> {
     return this.http.delete<TaxAccount>(this.taxAccountUrl +'/'+ taxAccountId)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete Tax Account', null)));
  }

  getTaxGroups(){
    return this.http.get<Array<TaxGroup>>(this.taxGroupUrl).pipe(
      retry(2),
      catchError(this.handleError('Get Tax Groups', null)));
  }

  addTaxGroup(taxGroup): Observable<TaxGroup> {
    return this.http.post<TaxGroup>(this.taxGroupUrl, taxGroup)
      .pipe(
        retry(2),
        catchError(this.handleError('Add Tax Group', null))
      )
  }

  updateTaxGroup(taxGroup): Observable<TaxGroup> {
    return this.http.put<TaxGroup>(this.taxGroupUrl, taxGroup)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Tax Group', null))
      )
  }

  deleteTaxGroup(taxGroupId): Observable<TaxGroup> {
     return this.http.delete<TaxGroup>(this.taxAccountUrl +'/'+ taxGroupId)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete Tax Group', null)));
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
