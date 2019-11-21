import { 
  Component, 
  OnInit, 
  Output, 
  Input,
  ViewChild, 
  EventEmitter,
  SimpleChange 
} from '@angular/core';
import {FormControl} from '@angular/forms';
import { MatAutocompleteTrigger, MatDialog, MatDialogRef, MatSnackBar } from '@angular/material';
import {ProductService} from './../product.service';
import {Product} from './../product';

@Component({
  selector: 'app-search-product',
  templateUrl: './search-product.component.html',
  styleUrls: ['./search-product.component.scss']
})
export class SearchProductComponent implements OnInit {

  productControl = new FormControl();
  @Input() placeholder?: string = "Select Product";
  @Input() selectedProduct: Product;
  @Input() selectedProductId: string;
  @Output() selectionCleared = new EventEmitter<Product>();
	@Output() productSelected = new EventEmitter<Product>();

	@ViewChild(MatAutocompleteTrigger, {static: false}) trigger;

  filteredProducts: Array<Product>;

  constructor(
  	private productService: ProductService,
    public snackBar: MatSnackBar,
    private dialog: MatDialog,
  ) { }

  ngOnInit() {
  	this.productControl.valueChanges.subscribe(val => {
      if(typeof val === "string" && val.length > 2){
        this.productService.fetchFilteredProductList(val)
        .subscribe((productList)=>{
          this.filteredProducts = productList;
        });
      }
  	});
  }

  onFocus(){
    this.trigger._onChange(""); 
    this.trigger.openPanel();
  }

  selected($event){
    if($event.option.value.role===null){
      $event.option.value.role = {id:undefined, name: "", description:""}
    }
    this.selectedProduct = $event.option.value;
  	this.productSelected.emit($event.option.value);
  }

  displayFn(item: any): string | undefined{
    return item?item.name:undefined
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}) {
    for (let propName in changes) {
      if(propName==="selectedProduct" && changes['selectedProduct'].currentValue !== undefined){
        console.log(changes['selectedProduct'].currentValue.name);
        this.productControl.setValue(changes['selectedProduct'].currentValue);
      } 
      if(propName==="selectedProductId" && changes['selectedProductId'].currentValue !== undefined){
        this.productService.getProducts({id: this.selectedProductId}).subscribe((res)=>{
          this.selectedProduct = res[0];
          this.productControl.setValue(this.selectedProduct);
        });
      }
    }
  }

  clearSelection(){
    this.selectionCleared.emit(this.selectedProduct);
    this.selectedProduct = undefined;
    this.productControl.setValue(null);
  }
}
