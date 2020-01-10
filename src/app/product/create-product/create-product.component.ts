import { Component, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { ProductService } from './../product.service';
import { Product } from './../product';
import { MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material';
import { NotifierService } from 'angular-notifier';
import { Location } from '@angular/common';


@Component({
  selector: 'app-create-product',
  templateUrl: './create-product.component.html',
  styleUrls: ['./create-product.component.scss']
})
export class CreateProductComponent implements OnInit {

  productForm: FormGroup;
  productExtraInfoForm: FormGroup;
  product: Product;

  	constructor(
  		private productService: ProductService,
      private formBuilder: FormBuilder,
      private route: ActivatedRoute,
      private notifier: NotifierService,
      private location: Location
  	) {
      this.productForm = formBuilder.group({
        name: ['', [Validators.required]],
        isPurchased: [true],
        isSaleable:[true]
      });
    }

	ngOnInit() {
    var id = this.route.snapshot.paramMap.get("id");
    this.product = new Product(); 
    if (id) { 
      this.productService.getProducts({id: id}).subscribe((res)=>{
        this.product=res[0];
        this.initializeProductExtraInfoForm();
        this.setForm();
      });
    } 
	}

  setForm(){
    this.productForm.get("name").setValue(this.product.name);  
    if(this.product.productType===undefined || this.product.productType===''){
      this.product.productType='consumable';
    }
    this.productExtraInfoForm.get("internalReference").setValue(this.product.internalReference);
    this.productExtraInfoForm.get("internalNotes").setValue(this.product.internalNotes);
    this.productExtraInfoForm.get("salePrice").setValue(this.product.salePrice);
    this.productExtraInfoForm.get("costPrice").setValue(this.product.costPrice);
    this.productExtraInfoForm.get("barcode").setValue(this.product.barcode);
  }

  initializeProductExtraInfoForm(){
    this.productExtraInfoForm = this.formBuilder.group({
      internalReference:[''],
      internalNotes: [''],
      barcode: [''],
      productType: ['Consumable', [Validators.required]],
      salePrice: ['0.0', [Validators.required]],
      costPrice:['0.0', [Validators.required]],
      invoicingPolicy:[]
    })
  }

  saveProduct(){
    this.product.name = this.productForm.get("name").value;
    this.product.isSaleable = this.productForm.get("isSaleable").value;
    this.product.isPurchased = this.productForm.get("isPurchased").value;

    if(!this.product.id){
      this.productService.addProduct(this.product).subscribe((res)=>{
        this.product=res;
        this.initializeProductExtraInfoForm();
        this.notifier.notify("success", "Product created successfully");
      });  
    }else{
      this.updateProductInfo();
      this.productService.updateProduct(this.product).subscribe((product)=>{
        this.product=product;
        this.notifier.notify("success", "Product details updated successfully");
      });  
    }
    
  }

  updateProductInfo(){
    this.product.internalNotes = this.productExtraInfoForm.get("internalNotes").value;
    this.product.barcode = this.productExtraInfoForm.get("barcode").value;
    this.product.internalReference = this.productExtraInfoForm.get("internalReference").value;
    this.product.invoicingPolicy = this.productExtraInfoForm.get("invoicingPolicy").value;
    this.product.barcode = this.productExtraInfoForm.get("barcode").value;
    this.product.salePrice = this.productExtraInfoForm.get("salePrice").value;
    this.product.costPrice = this.productExtraInfoForm.get("costPrice").value;
  }

  customerTaxesModified(event){
    this.product.customerTaxes = event;
  }

  incomeTaxAccountSelected(event){
    this.product.incomeTaxAccount = event;
  }

  vendorTaxesModified(event){
    this.product.vendorTaxes = event;
  }

  expenseTaxAccountSelected(event){
    this.product.expenseTaxAccount = event;
  }

  selectedProductTaxonomyModified(event){
    this.product.taxonomy = event;
  }

  discard(){
    this.location.back();
  }
}
