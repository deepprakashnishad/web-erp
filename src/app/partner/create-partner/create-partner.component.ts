import { Component, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { PartnerService } from './../partner.service';
import { Partner } from './../partner';
import { PaymentTerm } from './../../accounts/payment-terms/payment-term';
import { MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material';
import { CreateAddressComponent } from './../../shared/components/address/create-address/create-address.component';
import { NotifierService } from 'angular-notifier';
import { Location } from '@angular/common';



@Component({
  selector: 'app-create-partner',
  templateUrl: './create-partner.component.html',
  styleUrls: ['./create-partner.component.scss']
})
export class CreatePartnerComponent implements OnInit {

  partnerForm: FormGroup;
  partnerAddressForm: FormGroup;
  partnerExtraInfoForm: FormGroup;
  selectedPaymentTerm: PaymentTerm;
  partner: Partner;
	partners: Array<Partner>;
	partnerFilteredList: Observable<Partner[]>
  	@ViewChild(MatAutocompleteTrigger, {static: false}) trigger;

  	constructor(
  		private partnerService: PartnerService,
      private formBuilder: FormBuilder,
      private route: ActivatedRoute,
      private notifier: NotifierService,
      private location: Location
  	) {
      this.partnerForm = formBuilder.group({
        name: ['', [Validators.required]],
        partnerType: ['company', [Validators.required]],
        designation:['']
      });
    }

	ngOnInit() {
    var id = this.route.snapshot.paramMap.get("id");
    this.partner = new Partner(); 
    var type = this.route.snapshot.paramMap.get("type");
    if(type && type.match("customer")){
      this.partner.isCustomer = true; 
    }else if(type && type.match("vendor")){
      this.partner.isSupplier = true;
    }
    if (id) { 
      this.partnerService.getPartner({id: id}).subscribe((res)=>{
        this.partner=res[0];
        this.initializePartnerAddressForm();
        this.setForm();
      });
    }
	}

  setForm(){
    this.partnerForm.get("name").setValue(this.partner.name);  
    this.partnerForm.get("partnerType").setValue(this.partner.partnerType);
    this.partnerForm.get("designation").setValue(this.partner.designation);
    this.partnerAddressForm.get("street1").setValue(this.partner.street1);
    this.partnerAddressForm.get("street2").setValue(this.partner.street2);
    this.partnerAddressForm.get("city").setValue(this.partner.city);
    this.partnerAddressForm.get("state").setValue(this.partner.state);
    this.partnerAddressForm.get("country").setValue(this.partner.country);
    this.partnerAddressForm.get("pincode").setValue(this.partner.pincode);
    this.partnerAddressForm.get("website").setValue(this.partner.website);
    this.partnerAddressForm.get("mobile").setValue(this.partner.mobile);
    this.partnerAddressForm.get("phone").setValue(this.partner.phone);
    this.partnerAddressForm.get("tags").setValue(this.partner.tags);
    this.partnerAddressForm.get("email").setValue(this.partner.email);
    this.partnerAddressForm.get("fax").setValue(this.partner.fax);
    this.partnerAddressForm.get("language").setValue(this.partner.language);

    this.partnerExtraInfoForm.get("internalNotes").setValue(this.partner.internalNotes);
  }

  initializePartnerAddressForm(){
    this.partnerAddressForm = this.formBuilder.group({
      street1: ['', [Validators.required]],
      street2: [''],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      country: ['', [Validators.required]],
      pincode: ['', [Validators.required]],
      website: [''],
      mobile: [''],
      phone: [''],
      tags: [''],
      email: [''],
      fax: [''],
      language: [''],
    });

    this.partnerExtraInfoForm = this.formBuilder.group({
      internalNotes: [''],
      isSupplier: [this.partner.isSupplier],
      isCustomer: [this.partner.isCustomer]
    });
  }

  savePartner(){
    this.partner.name = this.partnerForm.get("name").value;
    this.partner.partnerType = this.partnerForm.get("partnerType").value;
    if(this.partner.partnerType.match("individual")){
      this.partner.designation = this.partnerForm.get("designation").value;
    }
    if(!this.partner.id){
      this.partnerService.addPartner(this.partner).subscribe((res)=>{
        this.partner=res;
        this.initializePartnerAddressForm();
        this.notifier.notify("success", `Partner ${this.partner.name} created successfully`);
      });  
    }else{
      this.updatePartnerInfo();
      this.partnerService.updatePartner(this.partner).subscribe((partner)=>{
        this.partner=partner;
        this.notifier.notify("success", `Partner ${this.partner.name} updated successfully`);
      });  
    }
    
  }

  updatePartnerInfo(){
    this.partner.street1 = this.partnerAddressForm.get("street1").value;
    this.partner.street2 = this.partnerAddressForm.get("street2").value;
    this.partner.state = this.partnerAddressForm.get("state").value;
    this.partner.city = this.partnerAddressForm.get("city").value;
    this.partner.country = this.partnerAddressForm.get("country").value;
    this.partner.pincode = this.partnerAddressForm.get("pincode").value;

    this.partner.phone = this.partnerAddressForm.get("phone").value;
    this.partner.mobile = this.partnerAddressForm.get("mobile").value;
    this.partner.fax = this.partnerAddressForm.get("fax").value;
    this.partner.email = this.partnerAddressForm.get("email").value;
    this.partner.website = this.partnerAddressForm.get("website").value;
    this.partner.tags = this.partnerAddressForm.get("tags").value;
    this.partner.language = this.partnerAddressForm.get("language").value;
    this.partner.isCustomer = this.partnerExtraInfoForm.get("isCustomer").value;
    this.partner.isSupplier = this.partnerExtraInfoForm.get("isSupplier").value;
  }

  saveInternalNotes(){
    this.partner.internalNotes = this.partnerExtraInfoForm.get("internalNotes").value;
    this.partnerService.updatePartner(this.partner).subscribe((partner)=>{
      this.partner=partner;
      this.notifier.notify("success", "Internal notes updated successfully.");
    });
  }

  salesPaymentTermSelected(event){
    this.partner.salesPaymentTermId = event.id;
  }

  purchasePaymentTermSelected(event){
    this.partner.purchasePaymentTermId = event.id;
  }

  partnerSelected(event){
  }

  discard(){
    this.location.back();
  }
}
