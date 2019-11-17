import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonAddEdit.ComponentComponent } from './person-add-edit.component.component';

describe('PersonAddEdit.ComponentComponent', () => {
  let component: PersonAddEdit.ComponentComponent;
  let fixture: ComponentFixture<PersonAddEdit.ComponentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PersonAddEdit.ComponentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PersonAddEdit.ComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
