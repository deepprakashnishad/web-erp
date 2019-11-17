import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentTermsSearchComponent } from './payment-terms-search.component';

describe('PaymentTermsSearchComponent', () => {
  let component: PaymentTermsSearchComponent;
  let fixture: ComponentFixture<PaymentTermsSearchComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymentTermsSearchComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentTermsSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
