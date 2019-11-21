import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './../material.module'
import { FlexLayoutModule } from "@angular/flex-layout";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { FileUploadModule } from 'ng2-file-upload';
import { ProductRoutingModule } from './product-routing.module';
import { SharedModule } from './../shared/shared.module';

import { ProductComponent } from './product.component';
import { ProductService } from './product.service';
import { CreateProductComponent } from './create-product/create-product.component';
import { BrandComponent } from '../product/brand/brand.component';
import { AddEditBrandComponent } from '../product/brand/add-edit-brand/add-edit-brand.component';
import { ViewBrandComponent } from '../product/brand/view-brand/view-brand.component';
import { BrandSelectorComponent } from '../product/brand/brand-selector/brand-selector.component';
import { FacetComponent } from '../product/facet/facet.component';
import { AddEditFacetComponent } from '../product/facet/add-edit-facet/add-edit-facet.component';
import { ViewFacetComponent } from '../product/facet/view-facet/view-facet.component';
import { FacetChipInputComponent } from '../product/facet/facet-chip-input/facet-chip-input.component';
import { FacetInputComponent } from '../product/facet/facet-input/facet-input.component';
import { CategoryComponent } from '../product/category/category.component';
import { AddEditCategoryComponent } from '../product/category/add-edit-category/add-edit-category.component';
import { ViewCategoryComponent } from '../product/category/view-category/view-category.component';
import { TaxonomyChipInputComponent } from './category/taxonomy-chip-input/taxonomy-chip-input.component';
import { CategoryTreeDatabase } from '../product/category/CategoryTreeDatabase';
import { CategoryTreeComponent } from '../product/category/category-tree/category-tree.component';
import { CategoryTreeNodeComponent } from '../product/category/category-tree-node/category-tree-node.component';
import { TaxonomySelectorComponent } from '../product/category/taxonomy-selector/taxonomy-selector.component';
import { FacetControlComponent } from './facet/facet-control/facet-control.component';
import { FacetValueComponent } from './facet/facet-value/facet-value.component';
import { SearchProductComponent } from './search-product/search-product.component';
import { AddEditStoreComponent } from './store/add-edit-store/add-edit-store.component';
import { StoreComponent } from './store/store.component';
import { StoreSelectorComponent } from './store/store-selector/store-selector.component';
import { ViewStoreComponent } from './store/view-store/view-store.component';
import { AccountsModule } from '../accounts/accounts.module';
import { CategoryChipInputComponent } from './category/category-chip-input/category-chip-input.component';

@NgModule({
  declarations: [
  	ProductComponent, 
    CreateProductComponent, 
    BrandComponent,
    AddEditBrandComponent,
    ViewBrandComponent,
    FacetComponent,
    AddEditFacetComponent,
    ViewFacetComponent,
    FacetChipInputComponent,
    FacetInputComponent,
    TaxonomyChipInputComponent,
    CategoryComponent,
    AddEditCategoryComponent,
    ViewCategoryComponent,
    CategoryTreeComponent,
    CategoryTreeNodeComponent,
    TaxonomySelectorComponent,
    BrandSelectorComponent,
    FacetControlComponent,
    FacetValueComponent,
    SearchProductComponent,
    AddEditStoreComponent,
    StoreComponent,
    StoreSelectorComponent,
    ViewStoreComponent,
    CategoryChipInputComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    FlexLayoutModule,
    FileUploadModule,
    FormsModule,
    ReactiveFormsModule,
    ProductRoutingModule,
    AccountsModule,
    SharedModule
  ],
  providers:[ProductService, CategoryTreeDatabase],
  exports:[SearchProductComponent],
  entryComponents:[CategoryTreeNodeComponent, AddEditCategoryComponent, TaxonomySelectorComponent],
})
export class ProductModule { }
