import { TestBed, inject } from '@angular/core/testing';

import { AuthenticationService } from './authentication.service';
import {APP_CONFIG, IAppConfig} from '../app.config';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

describe('AuthenticationService', () => {

	let service: AuthenticationService;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule],
      providers: [
        AuthenticationService,
        { provide: APP_CONFIG, useValue: 'AppConfig' }
      ]
    });
    service = TestBed.get(AuthenticationService);
  });

  it('should be created', inject([AuthenticationService], (service: AuthenticationService) => {
    expect(service).toBeTruthy();
  }));

  it('should use AuthenticationService', ()=>{
  	service = TestBed.get(AuthenticationService);
  });
});
