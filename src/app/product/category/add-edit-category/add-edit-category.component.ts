import { Component, OnInit, Inject,ViewChild } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import {FacetInputComponent} from './../../facet/facet-input/facet-input.component';
import { CategoryService } from '../category.service';
import { AuthenticationService } from '../../../authentication/authentication.service';
import { FileUploader, FileSelectDirective, FileItem } from 'ng2-file-upload/ng2-file-upload';
import { Category } from '../category';
import { Facet } from './../../facet/facet';
import { CategoryChipInputComponent } from '../category-chip-input/category-chip-input.component';


@Component({
  selector: 'app-add-edit-category',
  templateUrl: './add-edit-category.component.html',
  styleUrls: ['./add-edit-category.component.scss']
})
export class AddEditCategoryComponent implements OnInit {

  @ViewChild('categoryInput', {static: false}) categoryInput: CategoryChipInputComponent;
  @ViewChild('primaryFacetsInput', {static: false}) primaryFacetsInput: FacetInputComponent;
  @ViewChild('secondaryFacetsInput', {static: false}) secondaryFacetsInput: FacetInputComponent;
  @ViewChild('filterFacetsInput', {static: false}) filterFacetsInput: FacetInputComponent;

	errors: Array<string> = [];
	categoryForm: FormGroup;
	category: Category;
  title: string;
 
  constructor(
  	private categoryService: CategoryService,
  	private fb: FormBuilder,
  	public dialogRef: MatDialogRef<AddEditCategoryComponent>,
    private authenticationService: AuthenticationService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit() {
  	this.categoryForm = this.fb.group({
  		title: ['', Validators.required],
  		isDepartment: [false]
  	});

  	if(this.data && this.data.category){
  		this.category = this.data.category;
      this.categoryInput.categories = this.category.childrens;
      this.primaryFacetsInput.facets = this.category.primaryFacets;
      this.secondaryFacetsInput.facets = this.category.secondaryFacets;
      this.filterFacetsInput.facets = this.category.filterFacets;

      this.title = `Edit ${this.data.category.title}`;
  	}else{
  		this.category = new Category();
      this.title = "Add New Category";
  	}
  }

  save(category){
  	if(category.id === undefined || category.id === null){
  		this.categoryService.addCategory(category)
  		.subscribe((category)=>{
  			this.dialogRef.close({success:true, category, msg: `${category.title} category created successfully`});
  		}, (err)=>{
        alert(err.error.msg);
      });
  	}else{
      category.childrens = this.categoryInput.categories;
      category.primaryFacets = this.primaryFacetsInput.facets;
      category.secondaryFacets = this.secondaryFacetsInput.facets;
      category.filterFacets = this.filterFacetsInput.facets;
  		this.categoryService.updateCategory(category)
  		.subscribe((category)=>{
  			this.dialogRef.close({category, msg: `${category.title} category updated successfully`});
  		}, error=>{
  			this.errors.push(error.error.msg);
  		});
  	}
  }
}
