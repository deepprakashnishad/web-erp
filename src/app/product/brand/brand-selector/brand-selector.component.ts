import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';
import { map, startWith, switchMap, filter } from 'rxjs/operators';
import { BehaviorSubject, Observable, of as observableOf } from 'rxjs';
import { BrandService } from '../brand.service';
import { Brand } from '../brand';

@Component({
  selector: 'app-brand-selector',
  templateUrl: './brand-selector.component.html',
  styleUrls: ['./brand-selector.component.scss']
})
export class BrandSelectorComponent implements OnInit {

	@Input() brand: Brand;
	@Output() brandSelected = new EventEmitter<Brand>();

	brandControl: FormControl = new FormControl();
	brands: Array<Brand>;
	brandFilteredList: Observable<any[]>;

	constructor(
	  	private brandService: BrandService
	) { }

  	ngOnInit() {
  		this.brandService.getBrands()
	  	.subscribe((brands)=>{
	  		this.brands = brands;
	  	});

	  	this.brandFilteredList = this.brandControl.valueChanges.pipe(
	    startWith(''),
	    map((filterStr: string | null) => {
	      return this._filter(filterStr, this.brands)
	    }));
  	}

  	_filter(value:string, list: Array<any>): Array<any>{
	    if(value && typeof value==="string"){
	      const filterValue = value.toLowerCase();
	        return list.filter(option => (option.sname.toLowerCase()
	        	.includes(filterValue)));  
	    } else if(list){
	      return list;
	    }
	} 

	displayFn(brand?: Brand): string | undefined {
	    return brand ? brand.sname : undefined;
	}

	selected($event){
		this.brand = $event.option.value;
		this.brandSelected.emit(this.brand);
	}
}
