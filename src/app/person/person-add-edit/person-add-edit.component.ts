import { Component, OnInit, Inject } from '@angular/core';

import { MatDialogRef, MAT_DIALOG_DATA, MatSnackBar } from '@angular/material';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { Person } from './../person';
import { Role } from './../../role/role';
import { PersonService } from './../person.service';
import { RoleService } from './../../role/role.service';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-person-add-edit.component',
  templateUrl: './person-add-edit.component.html',
  styleUrls: ['./person-add-edit.component.scss']
})
export class PersonAddEditComponent implements OnInit {

  personForm: FormGroup;
  person: Person;
  title: string;
  errors: Array<string>=[];
  roles: Array<Role>

  constructor(
  	private PersonService: PersonService,
  	private fb: FormBuilder,
    private personService: PersonService,
    private roleService: RoleService,
    public snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<PersonAddEditComponent>,
    private notifier: NotifierService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit() {
  	this.personForm = this.fb.group({
  		name: ['', Validators.required],
  		mobile: ['', [Validators.required]],
      email: ['']
  	});

  	if(this.data && this.data.person){
  		this.person = this.data.person;
      console.log(this.person);
      this.title = "Edit " + this.data.person.name;
  	}else{
  		this.person = {id:undefined, name:"", mobile:"", email:"", permissions:[], status:"", role: null};
      this.title = "Add New Person";
  	}

    this.roleService.getRoles().subscribe(
      roles => {
        this.roles = roles;
      }
    );
  }

  save(person){
  	if(person.id === undefined || person.id === null){
  		this.personService.add(person)
  		.subscribe((person)=>{
        this.person = person;
        this.notifier.notify("success",`${person.name} created successfully. Assign role and permissions`);
  			// this.openSnackBar(person.name + " created successfully. Assign role and permissions", "Dismiss");
  		}, (error)=>{
  			this.errors.push(error.error.msg);
  		});
  	}else{
  		this.personService.update(person)
  		.subscribe((person)=>{
        person.permissions = this.person.permissions;
        this.updatePersonPermission(person);
        this.notifier.notify("success",`${person.name} updated successfully`);
  		}, error=>{
  			this.errors.push(error.error.msg);
  		});
  	}
  }

  updatePersonPermission(person){
    this.personService.updatePermissions(person)
    .subscribe((person)=>{
      this.dialogRef.close(person);  
    }, (error)=>{
      this.errors.push("Person detail updated but failed to update permission");
    });    
  }

  selectRole(role: Role){
    this.person.role = role;
    this.person.permissions = role.permissions;
  }

  onPermissionUpdate($event){
    this.person.permissions = $event;
  }
}
