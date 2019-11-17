import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { BankService } from './../bank.service';
import { Bank } from './../bank';
import { Partner } from './../../partner/partner';


@Component({
  selector: 'app-add-account',
  templateUrl: './add-account.component.html',
  styleUrls: ['./add-account.component.scss']
})
export class AddAccountComponent implements OnInit {

	accountForm: FormGroup;
	accountHolder: Partner;
	accountHolderName: string;
	accountNumber: string;
	accountUserType: string;
	accountUserId: string;
	bank: Bank;

  constructor(
  	private formBuilder: FormBuilder,
  	private route: ActivatedRoute,
  	private bankService: BankService,
  ) {
  	this.accountForm = formBuilder.group({
        accNumber: ['', [Validators.required]],
        accHolderName: ['', [Validators.required]],
        accountHolder: [''],
        bank: ['']
    });
  }

  ngOnInit() {
  	this.accountUserType = this.route.snapshot.paramMap.get("accountUserType");
  	this.accountUserId = this.route.snapshot.paramMap.get("accountUserId");
  	console.log(this.route.snapshot);
  }

  saveAccount(){
  	var obj = {
  		accountNumber: this.accountForm.get("accNumber").value,
  		accountHolderName: this.accountForm.get("accHolderName").value,
  		accountHolder: this.accountHolder.id,
  		bank: this.bank.name,
  		ifsc: this.bank.ifsc,
  		accountUserType: this.accountUserType,
  		accountUserId: this.accountUserId
  	}

  	this.bankService.addAccount(obj)
  		.subscribe((res)=>console.log(res));
  }

  bankSelected($event){
  	this.bank = $event;
  }

  accountHolderSelected($event){
  	this.accountHolder = $event;
  	this.accountForm.get("accHolderName").setValue(this.accountHolder.name);
  }

  isInValid(){
  	if(this.accountForm.valid && this.bank && this.accountHolder)
  		return false;
  	else
  		return true;
  	
  }
}
