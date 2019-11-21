import { 
  Component, 
  OnInit, 
  Output, 
  Input,
  ViewChild, 
  EventEmitter,
  SimpleChange 
} from '@angular/core';
import {FormControl} from '@angular/forms';
import { MatAutocompleteTrigger, MatDialog, MatDialogRef, MatSnackBar } from '@angular/material';
import {PersonService} from './../person.service';
import {Person} from './../person';
import { PersonAddEditComponent } from './../person-add-edit/person-add-edit.component';

@Component({
  selector: 'app-person-search',
  templateUrl: './person-search.component.html',
  styleUrls: ['./person-search.component.scss']
})
export class PersonSearchComponent implements OnInit {

  personControl = new FormControl();
  @Input() placeholder?: string = "Select Person";
  @Input() selectedPerson: Person;
  @Output() selectionCleared = new EventEmitter<Person>();
	@Output() personSelected = new EventEmitter<Person>();

	@ViewChild(MatAutocompleteTrigger, {static: false}) trigger;

  filteredPersons: Array<Person>;

  constructor(
  	private personService: PersonService,
    public snackBar: MatSnackBar,
    private dialog: MatDialog,
  ) { }

  ngOnInit() {
  	this.personControl.valueChanges.subscribe(val => {
      if(typeof val === "string" && val.length > 3){
        this.personService.fetchFilteredPersonList(val)
        .subscribe((personList)=>{
          this.filteredPersons = personList;
        });
      }
  	});
  }

  onFocus(){
    this.trigger._onChange(""); 
    this.trigger.openPanel();
  }

  selected($event){
    if($event.option.value.role===null){
      $event.option.value.role = {id:undefined, name: "", description:""}
    }
    this.selectedPerson = $event.option.value;
  	this.personSelected.emit($event.option.value);
  }

  displayFn(item: any): string | undefined{
    return item?item.name:undefined
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}) {
    for (let propName in changes) {
      if(propName==="selectedPerson" && changes['selectedPerson'].currentValue !== undefined){
        console.log(changes['selectedPerson'].currentValue.name);
        this.personControl.setValue(changes['selectedPerson'].currentValue);
      } 
    }
  }

  onAddClick(){
    const dialogRef = this.dialog.open(PersonAddEditComponent);

    dialogRef.afterClosed().subscribe((result) => {
      if(result !== false){
        this.selectedPerson = result;
        this.personSelected.emit(this.selectedPerson);
        this.personControl.setValue(this.selectedPerson.name);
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
        this.personSelected.emit(this.selectedPerson);
        this.personControl.setValue(this.selectedPerson);
      }
    });
  }

  openSnackBar(message: string, action: string) {
    this.snackBar.open(message, action, {
      duration: 5000
    });
  }

  clearSelection(){
    this.selectionCleared.emit(this.selectedPerson);
    this.selectedPerson = undefined;
    this.personControl.setValue(null);
  }
}
