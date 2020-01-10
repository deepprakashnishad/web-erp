import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { Country } from '../country';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatTable } from '@angular/material';
import { AddressService } from './../address.service';
import { NotifierService } from 'angular-notifier';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-edit-country',
  templateUrl: './add-edit-country.component.html',
  styleUrls: ['./add-edit-country.component.scss']
})
export class AddEditCountryComponent implements OnInit {

  public title: string = "Create New Country";
  public country: Country = new Country();
  public formGroup: FormGroup;
  displayedColumns: Array<string> = ["taxAccount", "taxAccountToApply", "actions"];

  constructor(
    private dialogRef: MatDialogRef<AddEditCountryComponent>,
    @Inject(MAT_DIALOG_DATA)private data: any,
    private AddressService: AddressService,
    private notifier: NotifierService,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.formGroup = this.fb.group({
      name: ['', [Validators.required]],
      code: ['', [Validators.required]],
      callingCode: ['']
    });

    if(Object.keys(this.data).length>0){
      this.country = this.data.country;
      this.title = this.data.title;
      this.initializeForm();  
    }
  }

  initializeForm(){
    this.formGroup.get("name").setValue(this.country.name);
    this.formGroup.get("code").setValue(this.country.code);
    this.formGroup.get("callingCode").setValue(this.country.callingCode);
  }

  discard(){
    this.dialogRef.close();
  }

  save(){
    this.country.name = this.formGroup.get("name").value;
    this.country.code = this.formGroup.get("code").value;
    this.country.callingCode = this.formGroup.get("callingCode").value; 
    if(this.country.id){
      this.AddressService.updateCountry(this.country).subscribe(res=>{
        this.country = res;
        this.notifier.notify("success", `Country ${this.country.name} updated successfully`);
        this.dialogRef.close(this.country);
      });
    }else{
      this.AddressService.addCountry(this.country).subscribe(res=>{
        this.country = res;
        this.notifier.notify("success", `Country ${this.country.name} created successfully`);
        this.dialogRef.close(this.country);
      });
    }
  }
}
