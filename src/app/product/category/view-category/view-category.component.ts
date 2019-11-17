import { Component, OnInit, Input } from '@angular/core';
import { MatDialog, MatDialogRef, MatSnackBar } from '@angular/material';
import { Category } from '../category';
import { CategoryService } from '../category.service';
import { AddEditCategoryComponent } from '../add-edit-category/add-edit-category.component';
import { DialogService } from 'src/app/shared/components/confirm-dialog/dialog.service';

@Component({
  selector: 'app-view-category',
  templateUrl: './view-category.component.html',
  styleUrls: ['./view-category.component.scss']
})
export class ViewCategoryComponent implements OnInit {

	categories: Array<Category>;
	@Input() isEditPermitted: boolean = false;
  @Input() isAddPermitted: boolean = false;

	filterStr:string = '';

  constructor(
    private dialog: MatDialog,
    public snackBar: MatSnackBar,
    private categoryService: CategoryService,
    private dialogService: DialogService
  ) { }

  ngOnInit() {
    this.categoryService.getCategories()
  	.subscribe((res)=>{
  		this.categories = res;
  	});
  }

  /* openAddCategoryDialog(category: Category){
    const dialogRef = this.dialog.open(AddEditCategoryComponent,{
      height: '600px',
      width: '900px',
    });


    dialogRef.afterClosed().subscribe((result) => {
      if(result.success){
        this.categories.push(result.category);
        
        this.snackBar.open(
          result.msg, "Dismiss", {
          duration: 5000
        });
      }
    });
  } */

  openAddEditCategoryDialog(category){
  	const dialogRef = this.dialog.open(AddEditCategoryComponent, {
      height: '600px',
      width: '900px',
      data: {
        category: category
      },

    });

  	dialogRef.afterClosed().subscribe((result) => {
      if(result){
        if(!category){
          this.categories.push(result.category);
        }
        this.snackBar.open(
          result.msg, "Dismiss", {
          duration: 5000
        });
      }
    });
  }

  deleteCategory(category){
    const index = this.categories.indexOf(category);

    this.dialogService
      .confirm("Delete category entry", `Are you sure to delete ${category.title} entry?`)
      .subscribe(res => {
          if(res){
            this.categoryService.deleteCategory(category.id)
            .subscribe(category=>{
              this.categories.splice(index, 1);
              this.openSnackBar('Category deleted successfully', 'Dismiss');
            })
          }
      });
  }

  openSnackBar(message: string, action: string) {
    this.snackBar.open(message, action, {
      duration: 5000
    });
  }
}
