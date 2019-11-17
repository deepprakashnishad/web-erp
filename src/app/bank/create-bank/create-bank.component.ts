import { Component, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { BankService } from './../bank.service';
import { MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material';
import { Bank } from './../bank';

@Component({
  selector: 'app-create-bank',
  templateUrl: './create-bank.component.html',
  styleUrls: ['./create-bank.component.scss']
})
export class CreateBankComponent implements OnInit {

  bankForm: FormGroup;
  bankAddressForm: FormGroup;
  bankExtraInfoForm: FormGroup;

  bank: Bank;
	banks: Array<Bank>;
	bankFilteredList: Observable<Bank[]>
  	@ViewChild(MatAutocompleteTrigger, {static: false}) trigger;

  	constructor(
      	private formBuilder: FormBuilder,
      	private route: ActivatedRoute,
      	private bankService: BankService,
  	) {
      this.bankForm = formBuilder.group({
        name: ['', [Validators.required]],
        ifsc: ['', [Validators.required]],
        street: [''],
  	    city: [''],
  	    state: [''],
  	    country: [''],
  	    pincode: [''],
  	    website: [''],
  	    mobile: [''],
  	    phone: [''],
  	    email: [''],
      });
    }

	ngOnInit() {
    var ifsc = this.route.snapshot.paramMap.get("ifsc");
    this.bank = new Bank(); 
    if (ifsc) { 
      this.bankService.getBank({ifsc: ifsc}).subscribe((res)=>{
        this.bank=res[0];
        this.setForm();
      });
    } 
	}

  setForm(){
    this.bankForm.get("name").setValue(this.bank.name);  
    this.bankForm.get("ifsc").setValue(this.bank.ifsc);
    this.bankForm.get("street").setValue(this.bank.street);
    this.bankForm.get("city").setValue(this.bank.city);
    this.bankForm.get("state").setValue(this.bank.state);
    this.bankForm.get("country").setValue(this.bank.country);
    this.bankForm.get("pincode").setValue(this.bank.pincode);
    this.bankForm.get("website").setValue(this.bank.website);
    this.bankForm.get("mobile").setValue(this.bank.mobile);
    this.bankForm.get("phone").setValue(this.bank.phone);
  }

  saveBank(){
    this.updateBankInfo();
    this.bankService.updateBank(this.bank).subscribe((bank)=>{
      this.bank=bank;
    });  
    
  }

  updateBankInfo(){
    this.bank = new Bank();
    this.bank.name = this.bankForm.get("name").value;
    this.bank.ifsc = this.bankForm.get("ifsc").value;
    this.bank.street = this.bankForm.get("street").value;
    this.bank.state = this.bankForm.get("state").value;
    this.bank.city = this.bankForm.get("city").value;
    this.bank.country = this.bankForm.get("country").value;
    this.bank.pincode = this.bankForm.get("pincode").value;
    this.bank.phone = this.bankForm.get("phone").value;
    this.bank.mobile = this.bankForm.get("mobile").value;
    this.bank.email = this.bankForm.get("email").value;
    this.bank.website = this.bankForm.get("website").value;
  }
}
