import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import {AuthenticationService} from '../authentication/authentication.service';
import {AuthResponse} from './../core/model/auth-response';
import { MatSnackBar } from '@angular/material';
import { FormGroup, FormBuilder, Validators, FormControl, ValidatorFn, ValidationErrors} from '@angular/forms';
import { PersonService} from './../person/person.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

	errors: Array<string> = [];
	profileForm: FormGroup;
	resources: Array<string>

  	constructor(
  		public fb: FormBuilder,
	    public snackBar: MatSnackBar,
	    private router: Router,
	    private personService: PersonService,
	    private authenticationService: AuthenticationService
  	) { }

  	ngOnInit() {

  		this.profileForm = this.fb.group({
  			name: [{value: this.authenticationService.getTokenOrOtherStoredData("name"), disabled:true}, Validators.required],
  			mobile:[this.authenticationService.getTokenOrOtherStoredData("mobile"), 
  					[Validators.required, Validators.pattern('^[789][0-9]{9}$')]],
  			email: [this.authenticationService.getTokenOrOtherStoredData("email"), 
  				[Validators.required, Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$')]],
  			status: [{value: "Active", disabled: true}],
  			role: [{value: this.authenticationService.getTokenOrOtherStoredData("role"), disabled: true}]
  		});

  		const strResources = this.authenticationService.getTokenOrOtherStoredData("resources");
  		this.resources = strResources.split(",");
  	}

  	update(){
  		if(this.profileForm.status !== "INVALID"){
  			let person = this.profileForm.value; 
  			person.role = this.authenticationService.getTokenOrOtherStoredData("role");
  			person.status = "Active";
  			person.name = this.authenticationService.getTokenOrOtherStoredData("name");
  			person.id = this.authenticationService.getTokenOrOtherStoredData("id");
  			this.personService.update(person).subscribe((person)=>{
  				this.authenticationService.patchStoredData(person);
  				this.openSnackBar('Update successful', 'Dismiss');
  			});
  		}
  	}

  	openSnackBar(message: string, action: string) {
	    this.snackBar.open(message, action, {
	      duration: 5000
	    });
	  }
}
