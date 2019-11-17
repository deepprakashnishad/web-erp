import { AuthenticationService } from '../authentication/authentication.service';
import { Injectable, Inject } from '@angular/core';
import { APP_CONFIG, IAppConfig } from '../app.config';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Bank } from './bank';
import { BankAccount } from './bank-account';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { NotifierService } from 'angular-notifier';


@Injectable({
  providedIn: 'root'
})
export class BankService {

	config: IAppConfig;
	bankUrl: string;

  constructor(
  	@Inject(APP_CONFIG) config: IAppConfig,
    private http: HttpClient,
    private notifier: NotifierService
  ) {
     this.bankUrl = config.BASE_URL + '/bank';
  }

  /*httpOptions = {
	  headers: new HttpHeaders({
	    'Content-Type':  'application/json',
    	'Authorization': 'Bearer ' + this.authenticationService.getTokenOrOtherStoredData()
	  })
	};*/

  getBank(criteria): Observable<Array<Bank>> {
    return this.http.get<Bank>(this.bankUrl, {
      params: criteria
    })
      .pipe(
        retry(2),
        catchError(this.handleError('Get Token', null)));
  }

  getBanks(): Observable<Array<Bank>> {
  	return this.http.get<Bank>(this.bankUrl)
  		.pipe(
  			retry(2),
  			catchError(this.handleError('Get Token', null))
      );
  }

  getBankAccounts(criteria): Observable<Array<BankAccount>> {
    return this.http.get<BankAccount>(this.bankUrl+'/accounts', {params: criteria})
      .pipe(
        retry(2),
        catchError(this.handleError('Get Token', null))
      );
  }

  addBank(bank): Observable<Bank> {
    return this.http.post<Bank>(this.bankUrl, bank )
    .pipe(
       retry(2),
       catchError(this.handleError('Add Bank', null)));
  }

  updateBank(bank): Observable<Bank> {
    console.log(bank);
    return this.http.put<Bank>(this.bankUrl, bank)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Bank', null))
      )
  }

  deleteBank(bankIFSC): Observable<Bank> {
     return this.http.delete<Bank>(this.bankUrl +'/'+ bankIFSC)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete Bank', null)));
  }

  addAccount(data){
    return this.http.post<Bank>(this.bankUrl+"/add-account", data)
    .pipe(
      retry(2),
      catchError(this.handleError('Add Account', null))
    )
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
