import { Component, OnInit, ChangeDetectorRef, Inject, ViewChild } from '@angular/core';
import { MatTable } from '@angular/material';
import {InvoiceService} from './../invoice.service';
import { Invoice } from './../invoice';
import { ActivatedRoute } from '@angular/router';
import { Content } from '@angular/compiler/src/render3/r3_ast';


@Component({
  selector: 'app-invoice',
  templateUrl: './invoice-list.component.html',
  styleUrls: ['./invoice-list.component.scss']
})
export class InvoiceListComponent implements OnInit {

	invoices: Array<Invoice> = [];
  isEditPermitted: boolean = false;
  isAddPermitted: boolean = false;
  displayedColumns: string[] = ["partner", "invoiceDate", "number", "salesPerson", "dueDate", "total", "amountDue", "status", "actions"];
  @ViewChild(MatTable, {static: false}) table: MatTable<Invoice>;
  invoiceFor: string;

  constructor(
    private invoiceService: InvoiceService,
    private route: ActivatedRoute
  ) { 
    route.params.subscribe((params) =>{
      if(params.invoiceFor && params.invoiceFor.length>0){
        this.invoiceFor = params.invoiceFor;
        this.initializeTable(params);
      }else{
        this.initializeTable({});
      }
    });
  }

  ngOnInit() {
  }

  initializeTable(criteria){
    this.invoiceService.getInvoicesByCriteria(criteria).subscribe((res)=>{
      this.invoices = res;
      // this.table.renderRows();
    });
  }
}
