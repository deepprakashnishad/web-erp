/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { TaxMapperComponent } from './tax-mapper.component';

describe('TaxMapperComponent', () => {
  let component: TaxMapperComponent;
  let fixture: ComponentFixture<TaxMapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TaxMapperComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TaxMapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
