import { Injectable, Inject } from '@angular/core';
import { APP_CONFIG, IAppConfig } from '../app.config';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Person } from './person';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { Team } from './team';
import { NotifierService } from 'angular-notifier';

@Injectable({
  providedIn: 'root'
})
export class PersonService {

	config: IAppConfig;
  personUrl: string;
  teamUrl: string;

  	constructor(
    @Inject(APP_CONFIG) config: IAppConfig,
    private notifier: NotifierService,
  	private http: HttpClient,
  ) {
     this.personUrl = config.BASE_URL + '/Person';
     this.teamUrl = config.BASE_URL + '/team'
  }

  get(): Observable<Array<Person>> {
  	return this.http.get<Person>(this.personUrl)
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  fetchFilteredPersonList(strQuery: any): Observable<Array<Person>> {
    let mUrl = this.personUrl+'/get?strQuery='+strQuery;
  	return this.http.get<Person>(mUrl)
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  add(Person): Observable<Person> {
    return this.http.post<Person>(this.personUrl, Person)
    .pipe(
       catchError(this.handleError('Add Person', null)));
  }

  update(Person): Observable<Person> {
    return this.http.put<Person>(this.personUrl, Person)
      .pipe(
        catchError(this.handleError('Update Person', null))
      )
  }

  updatePermissions(Person): Observable<Person> {
    return this.http.patch<Person>(this.personUrl+"/updatePermissionCollection", Person)
      .pipe(
        catchError(this.handleError('Update Person permission collection', null))
      )
  }

  delete(PersonId): Observable<Person> {
     return this.http.delete<Person>(this.personUrl +'/'+ PersonId)
    .pipe(
       catchError(this.handleError('Delete Person', null)));
  }

  getTeamList(): Observable<Array<Team>> {
  	return this.http.get<Team>(this.teamUrl)
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  fetchFilteredTeamList(strQuery: any): Observable<Array<Team>> {
    let mUrl = this.teamUrl+'/get?strQuery='+strQuery;
  	return this.http.get<Team>(mUrl)
  		.pipe(
  			catchError(this.handleError('Get Token', null)));
  }

  addTeam(Team): Observable<Team> {
    return this.http.post<Team>(this.teamUrl, Team)
    .pipe(
       catchError(this.handleError('Add Team', null)));
  }

  updateTeam(Team): Observable<Team> {
    return this.http.put<Team>(this.teamUrl, Team)
      .pipe(
        catchError(this.handleError('Update Team', null))
      )
  }

  deleteTeam(teamId): Observable<Team>{
    return this.http.delete<Team>(this.teamUrl+"/"+teamId)
    .pipe(
       catchError(this.handleError('Delete Team', null)));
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
