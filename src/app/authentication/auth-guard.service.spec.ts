import { TestBed, inject } from '@angular/core/testing';

// import { HttpClient, HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

import {APP_CONFIG, AppConfig} from '../app.config';
import { 
	CanLoad,
	CanActivate,
	Route,
	Router,
	ActivatedRouteSnapshot,
	RouterStateSnapshot,
 } from '@angular/router'

import { AuthGuardService } from './auth-guard.service';

describe('AuthGuardService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
    	imports: [HttpClientTestingModule, RouterTestingModule],
      providers: [
      	AuthGuardService,
      	{provide: APP_CONFIG, useValue: AppConfig},
      ]
    });
  });

  it('should be created', inject([AuthGuardService], (service: AuthGuardService) => {
    expect(service).toBeTruthy();
  }));
});
