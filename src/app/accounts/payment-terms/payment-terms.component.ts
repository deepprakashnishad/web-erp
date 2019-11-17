import {Component, OnInit ,ViewChild, AfterViewInit} from '@angular/core';
import {MatPaginator, MatTable} from '@angular/material';
import {MatSort} from '@angular/material/sort';
import {merge, Observable, of as observableOf} from 'rxjs';
import {catchError, map, startWith, switchMap} from 'rxjs/operators';
import {PaymentTerm} from './payment-term';
import {AccountsService} from './../accounts.service';



@Component({
  selector: 'app-payment-terms',
  templateUrl: './payment-terms.component.html',
  styleUrls: ['./payment-terms.component.scss']
})
export class PaymentTermsComponent implements OnInit {
	displayedColumns: string[] = ['createdAt', 'active','name', 'description', 'createdBy', 'modifiedBy', 'actions'];
	paymentTerms:Array<PaymentTerm> = [];
	isLoadingResults=true;
	@ViewChild(MatPaginator, {static: false}) paginator: MatPaginator;
  	@ViewChild(MatSort, {static: false}) sort: MatSort;
  	@ViewChild(MatTable, {static: false}) table: MatTable<any>;

  	constructor(private accountsService: AccountsService) { }

	ngOnInit() {
		this.accountsService.getPaymentTerms()
			.subscribe((res)=>{
				this.paymentTerms = res;
			})
	}

	ngAfterViewInit(){
		this.sort.sortChange.subscribe(() => this.paginator.pageIndex = 0);
	}

	deletePaymentTerm(id, index){		
		this.accountsService.deletePaymentTerm(id)
			.subscribe((res)=>{
				console.log(res);
				this.paymentTerms.splice(index, 1);
				this.table.renderRows();
			});
	}
}
