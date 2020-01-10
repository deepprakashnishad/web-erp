import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { CountryGroup } from '../country-group';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatTable } from '@angular/material';
import { AddressService } from './../address.service';
import { NotifierService } from 'angular-notifier';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-edit-country-group',
  templateUrl: './add-edit-country-group.component.html',
  styleUrls: ['./add-edit-country-group.component.scss']
})
export class AddEditCountryGroupComponent implements OnInit {

  public title: string = "Create New CountryGroup";
  public countryGroup: CountryGroup = new CountryGroup();
  public formGroup: FormGroup;
  displayedColumns: Array<string> = ["taxAccount", "taxAccountToApply", "actions"];

  constructor(
    private dialogRef: MatDialogRef<AddEditCountryGroupComponent>,
    @Inject(MAT_DIALOG_DATA)private data: any,
    private AddressService: AddressService,
    private notifier: NotifierService,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.formGroup = this.fb.group({
      name: ['', [Validators.required]],
    });

    if(Object.keys(this.data).length>0){
      console.log(this.data);
      this.countryGroup = this.data.countryGroup;
      this.title = this.data.title;
      this.initializeForm();  
    }
  }

  initializeForm(){
    this.formGroup.get("name").setValue(this.countryGroup.name);
  }

  discard(){
    this.dialogRef.close();
  }

  save(){
    this.countryGroup.name = this.formGroup.get("name").value;
    if(this.countryGroup.id){
      this.AddressService.updateCountryGroup(this.countryGroup).subscribe(res=>{
        this.countryGroup = res;
        this.notifier.notify("success", `CountryGroup ${this.countryGroup.name} updated successfully`);
        this.dialogRef.close(this.countryGroup);
      });
    }else{
      this.AddressService.addCountryGroup(this.countryGroup).subscribe(res=>{
        this.countryGroup = res;
        this.notifier.notify("success", `CountryGroup ${this.countryGroup.name} created successfully`);
        this.dialogRef.close(this.countryGroup);
      });
    }
  }

  selectedCountryesModified($event){
    this.countryGroup.countries = $event;
  }
}
