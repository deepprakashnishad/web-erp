import { Injectable, Inject } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Tag } from './tag';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { NotifierService } from 'angular-notifier';

@Injectable({
  providedIn: 'root'
})
export class TagService {

  tagUrl: string;
  tags: Array<Tag>

  constructor(
    private http: HttpClient,
    private notifier: NotifierService
  ) {
      this.tagUrl = environment.baseurl + '/tag';
  }

  getTagByName(tagName){
    if(this.tags !== undefined){
      for(var i=0;i<this.tags.length;i++){
        if(tagName === this.tags[i].name){
          return this.tags[i];
        }
      } 
    }   
    return null;
  }

  getTags(criteria): Observable<Array<Tag>> {
    return this.http.get<Tag>(this.tagUrl, {
      params: criteria
    })
      .pipe(
        catchError(this.handleError('Get Token', null)));
  }

  addTag(tag: Tag): Observable<Tag> {
    return this.http.post<Tag>(this.tagUrl, tag)
    .pipe(
       catchError(this.handleError('Add Tag', null)));
  }

  updateTag(tag): Observable<Tag> {
    return this.http.put<Tag>(this.tagUrl, tag)
      .pipe(
        catchError(this.handleError('Update Tag', null))
      )
  }

  updateTagPermissions(tag): Observable<Tag> {
    return this.http.put<Tag>(this.tagUrl+"/updatePermissionCollection", tag)
      .pipe(
        catchError(this.handleError('Update tag permission collection', null))
      )
  }

  deleteTag(tagId): Observable<Tag> {
     return this.http.delete<Tag>(this.tagUrl +'/'+ tagId)
    .pipe(
       catchError(this.handleError('Delete Tag', null)));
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
