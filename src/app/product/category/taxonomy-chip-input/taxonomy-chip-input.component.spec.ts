import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TaxonomyChipInputComponent } from './taxonomy-chip-input.component';

describe('TaxonomyChipInputComponent', () => {
  let component: TaxonomyChipInputComponent;
  let fixture: ComponentFixture<TaxonomyChipInputComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TaxonomyChipInputComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TaxonomyChipInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
