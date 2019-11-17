import { Injectable, Inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { Category } from './category';
import { CategoryTreeNode } from './CategoryTreeNode';
import { NotifierService } from 'angular-notifier';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

	categoryUrl: string;
  categoryTreeUrl: string;

  constructor(
    private http: HttpClient,
    private notifier: NotifierService
  ) {
     this.categoryUrl = environment.baseurl + '/category';
     this.categoryTreeUrl = environment.baseurl + '/CategoryTree'
  }

  getCategories(): Observable<Array<Category>> {
  	return this.http.get<Category>(this.categoryUrl)
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  addCategory(category): Observable<Category> {
    return this.http.post<Category>(this.categoryUrl, category)
    .pipe(
       catchError(this.handleError('Add Category', null)));
  }

  updateCategory(category): Observable<Category> {
    return this.http.put<Category>(this.categoryUrl, category)
      .pipe(
        catchError(this.handleError('Update Category', null))
      )
  }

  updateCategoryPermissions(category): Observable<Category> {
    return this.http.put<Category>(this.categoryUrl+"/updatePermissionCollection", category)
      .pipe(
        catchError(this.handleError('Update category permission collection', null))
      )
  }

  deleteCategory(categoryId): Observable<Category> {
     return this.http.delete<Category>(this.categoryUrl +'/'+ categoryId)
    .pipe(
       catchError(this.handleError('Delete Category', null)));
  }

  addCategoryNode(category, parent): Observable<any> {

    return this.http.post<CategoryTreeNode>(
      this.categoryTreeUrl, 
      {category: category, parent: parent})
    .pipe(
       catchError(this.handleError('Add Category', null)));
  }

  updateCategoryNode(category): Observable<CategoryTreeNode> {
    return this.http.put<CategoryTreeNode>(this.categoryTreeUrl, category)
      .pipe(
        catchError(this.handleError('Update Category', null))
      )
  }  

  deleteCategoryNode(nodeId): Observable<CategoryTreeNode> {
    return this.http.delete<CategoryTreeNode>(this.categoryTreeUrl+'/'+nodeId)
    .pipe(
       catchError(this.handleError('Delete Category', null)));
  }

  fetchCategoryTree(): Observable<Array<CategoryTreeNode>>{
    return this.http.get<CategoryTreeNode>(`${this.categoryUrl}/fetchCategoryTree`)
      .pipe(
        catchError(this.handleError('Get Token', null)));   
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
