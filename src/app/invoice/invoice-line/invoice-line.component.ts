import { Component, OnInit, ViewChild, Output, EventEmitter } from '@angular/core';
import {MatPaginator, MatTable, MatSort, MatDialog, MatTableDataSource} from '@angular/material';
import { InvoiceLine } from '../invoice-line';
import { CreateInvoiceLineComponent } from './create-invoice-line/create-invoice-line.component';

@Component({
  selector: 'app-invoice-line',
  templateUrl: './invoice-line.component.html',
  styleUrls: ['./invoice-line.component.scss']
})
export class InvoiceLineComponent implements OnInit {

  displayedColumns: string[] = ['product', 'description','account', 'quantity', 'unitPrice', 'taxes', 'amount', 'actions'];
	@ViewChild(MatPaginator, {static: false}) paginator: MatPaginator;
  @ViewChild(MatSort, {static: false}) sort: MatSort;
  @ViewChild(MatTable, {static: false}) table: MatTable<ElementContentEditable>;

  @Output() finalAmountModified = new EventEmitter<any>();

  invoiceLines: Array<InvoiceLine> = [];

  constructor(
    private dialog: MatDialog,
  ) { }

  ngOnInit() {
    
  }

  openNewEntryDialog(){
    const dialogRef = this.dialog.open(CreateInvoiceLineComponent, {
      width: "800px",
      height: "600px"
    });

    dialogRef.afterClosed().subscribe((result)=>{
      if(result){
        this.invoiceLines.push(result);
        this.calculateFinalAmount();
        this.table.renderRows();
      }
    });
  }

  openEditDialog(invoiceLine: InvoiceLine, index: number){
    const dialogRef = this.dialog.open(CreateInvoiceLineComponent, {
      width: "800px",
      height: "600px",
      data: invoiceLine
    });

    dialogRef.afterClosed().subscribe((result)=>{
      if(result){
        this.invoiceLines[index] = result;
        this.calculateFinalAmount();
        this.table.renderRows();
      }
    });
  }

  delete(index){
    this.invoiceLines.splice(index, 1);
    this.table.renderRows();
    this.calculateFinalAmount();
  }

  calculateFinalAmount(){
    var result = {
      totalAmount: 0.0,
      totalTax: 0.0,
      amountWithoutTax:0.0
    };   
    this.invoiceLines.every((invoiceLine: InvoiceLine)=>{
      result.amountWithoutTax += invoiceLine.amount;
      result.totalTax += invoiceLine.totalTax;
    });
    result.totalAmount = result.amountWithoutTax + result.totalTax;

    this.finalAmountModified.emit(result);
  }
}
