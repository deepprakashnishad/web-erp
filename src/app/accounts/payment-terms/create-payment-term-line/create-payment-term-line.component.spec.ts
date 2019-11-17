import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePaymentTermLineComponent } from './create-payment-term-line.component';

describe('CreatePaymentTermLineComponent', () => {
  let component: CreatePaymentTermLineComponent;
  let fixture: ComponentFixture<CreatePaymentTermLineComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreatePaymentTermLineComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreatePaymentTermLineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
