import { Component, OnInit } from '@angular/core';
import { ProductService } from './product.service'
import { Product } from './product';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

	products: Array<Product>=[];

  constructor(
  	private productService: ProductService
  ) { }

  ngOnInit() {
  	this.productService.getProducts().subscribe((res)=>{
  		this.products = res;
  	});
  }
}
