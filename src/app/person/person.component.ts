import { Component, OnInit, ViewChild } from '@angular/core';
import {Observable} from 'rxjs';
import {map, startWith} from 'rxjs/operators';
import {PersonService} from './person.service';
import {Person} from './person';
import { PersonAddEditComponent } from './person-add-edit/person-add-edit.component';
import {FormControl} from '@angular/forms';
import { MatDialog, MatDialogRef, MatSnackBar } from '@angular/material';

@Component({
  selector: 'app-person',
  templateUrl: './person.component.html',
  styleUrls: ['./person.component.scss']
})
export class PersonComponent implements OnInit {
	personList: Array<Person>;
	filteredPersons: Person[];
	selectedPerson: Person;
	filterStr:string = '';

  constructor(
    private personService: PersonService,
    private dialog: MatDialog,
    public snackBar: MatSnackBar,
  ) { 
  }

  ngOnInit() {
  }

  personSelected($event){
  	this.selectedPerson = $event;
  }

  onAddClick(){
    const dialogRef = this.dialog.open(PersonAddEditComponent);

    dialogRef.afterClosed().subscribe((result) => {
      if(result !== false){
        this.selectedPerson = result;
        // this.personControl.setValue(this.selectedPerson);
        this.openSnackBar(this.selectedPerson.name+" created successfully", "Dismiss");
      }
    });
  }

  onEditClick(){
    const dialogRef = this.dialog.open(PersonAddEditComponent, {
      data: {
        person: this.selectedPerson
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if(result){
        this.selectedPerson = result;
        this.openSnackBar(this.selectedPerson.name+" updated successfully", "Dismiss");
      }
      
    });
  }

  openSnackBar(message: string, action: string) {
    this.snackBar.open(message, action, {
      duration: 5000
    });
  }
}
