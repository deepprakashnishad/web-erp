import { AuthenticationService } from '../authentication/authentication.service';
import { Injectable, Inject } from '@angular/core';
import { APP_CONFIG, IAppConfig } from '../app.config';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Product } from './product';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { NotifierService } from 'angular-notifier';


@Injectable({
  providedIn: 'root'
})
export class ProductService {

	config: IAppConfig;
	productUrl: string;

  constructor(
  	@Inject(APP_CONFIG) config: IAppConfig,
    private http: HttpClient,
    private notifier: NotifierService
  ) {
     this.productUrl = config.BASE_URL + '/product';
  }

  /*httpOptions = {
	  headers: new HttpHeaders({
	    'Content-Type':  'application/json',
    	'Authorization': 'Bearer ' + this.authenticationService.getTokenOrOtherStoredData()
	  })
  };*/
  
  fetchFilteredProductList(strQuery: any): Observable<Array<Product>> {
    let mUrl = this.productUrl+'/get?strQuery='+strQuery;
  	return this.http.get<Product>(mUrl)
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  getProducts(criteria?: any): Observable<Array<Product>> {
  	return this.http.get<Product>(this.productUrl, {
      params: criteria
    })
  		.pipe(
  			retry(2),
  			catchError(this.handleError('Get Token', null))
      );
  }

  addProduct(product): Observable<Product> {
    return this.http.post<Product>(this.productUrl, product)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Product', null))
      )
  }

  updateProduct(product): Observable<Product> {
    return this.http.put<Product>(this.productUrl, product)
      .pipe(
        retry(2),
        catchError(this.handleError('Update Product', null))
      )
  }

  deleteProduct(productId): Observable<Account> {
     return this.http.delete<Product>(this.productUrl+ productId)
    .pipe(
       retry(2),
       catchError(this.handleError('Delete Product', null)));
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
