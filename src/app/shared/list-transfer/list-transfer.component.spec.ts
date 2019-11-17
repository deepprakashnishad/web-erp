import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTransferComponent } from './list-transfer.component';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import {APP_CONFIG, AppConfig} from './../../app.config';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { SharedModule } from  './../shared/shared.module';

describe('ListTransferComponent', () => {
  let component: ListTransferComponent;
  let fixture: ComponentFixture<ListTransferComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule, 
        RouterTestingModule, 
        ReactiveFormsModule,
        SharedModule,
      ],
      declarations: [ ListTransferComponent ],
      providers:[
        {provide: APP_CONFIG, useValue: AppConfig},
      ],
      schemas: [ NO_ERRORS_SCHEMA ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListTransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
