import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AddEditCategoryComponent } from './add-edit-category/add-edit-category.component';
import { MatSnackBar, MatAutocompleteSelectedEvent,MatDialog, MatDialogRef, 
       } from '@angular/material';
import { AuthenticationService } from '../../authentication/authentication.service';
import {CategoryService} from './category.service';
import { DialogService } from '../../shared/components/confirm-dialog/dialog.service';
import { Category } from './category';


@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit {

	categories: Array<Category>
  isEditPermitted: boolean = false;
  isAddPermitted: boolean = false;

  constructor(
  	private categoryService: CategoryService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private authenticationService: AuthenticationService,
    private dialogService: DialogService
  ) { }

  ngOnInit() {
    this.isAddPermitted = this.authenticationService
      .authorizeUser(['CREATE_CATEGORY']);
    this.isEditPermitted = this.authenticationService
      .authorizeUser(['UPDATE_CATEGORY', 'DELETE_CATEGORY']);
  }
}
