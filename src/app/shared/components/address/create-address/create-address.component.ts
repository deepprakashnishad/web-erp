import { Component, OnInit, Inject, Input, Output, EventEmitter } from '@angular/core';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { Address } from './../address';
import { AddressService } from './../address.service';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';


@Component({
  selector: 'app-create-address',
  templateUrl: './create-address.component.html',
  styleUrls: ['./create-address.component.scss']
})
export class CreateAddressComponent implements OnInit {

  addressForm: FormGroup;

  @Output() addressSaved = new EventEmitter<Array<Address>>();

  constructor(
    private addressService: AddressService,
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<CreateAddressComponent>,
    @Inject(MAT_DIALOG_DATA) public address: Address
  ) {}

  ngOnInit(){
    console.log(this.address);
    this.addressForm = this.formBuilder.group({
      id: [''],
      owner:[''],
      name: ['', [Validators.required]],
      street1: ['', [Validators.required]],
      street2: [''],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      country: ['', [Validators.required]],
      pincode: ['', [Validators.required]],
      mobile1: ['', [Validators.required]],
      mobile2: [''],
    });

    if(this.address===undefined){
      this.address = new Address();
    }else{
      this.addressForm.get("id").setValue(this.address.id);
      this.addressForm.get("street1").setValue(this.address.street1);
      this.addressForm.get("street2").setValue(this.address.street2);
      this.addressForm.get("name").setValue(this.address.name);
      this.addressForm.get("owner").setValue(this.address.owner);
      this.addressForm.get("city").setValue(this.address.city);
      this.addressForm.get("state").setValue(this.address.state);
      this.addressForm.get("country").setValue(this.address.country);
      this.addressForm.get("pincode").setValue(this.address.pincode);
      this.addressForm.get("mobile1").setValue(this.address.mobile1);
      this.addressForm.get("mobile2").setValue(this.address.mobile2);
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  onClickSave(){
    this.address = this.addressForm.value;
    if(this.address.id===undefined || this. address.id===''){
      delete this.address.id;
      this.addressService.addAddress(this.address).subscribe((res)=>{
        this.address = res;
        this.dialogRef.close(res);
      });
    }else{
      this.addressService.updateAddress(this.address).subscribe((res)=>{
        this.address = res;
        this.dialogRef.close(res);
      });
    }
  }
}
