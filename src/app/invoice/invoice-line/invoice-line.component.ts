import { Component, OnInit, ViewChild, Output, EventEmitter, OnChanges, Input, SimpleChange } from '@angular/core';
import {MatPaginator, MatTable, MatSort, MatDialog, MatTableDataSource} from '@angular/material';
import { InvoiceLine } from '../invoice-line';
import { CreateInvoiceLineComponent } from './create-invoice-line/create-invoice-line.component';

@Component({
  selector: 'app-invoice-line',
  templateUrl: './invoice-line.component.html',
  styleUrls: ['./invoice-line.component.scss']
})
export class InvoiceLineComponent implements OnInit, OnChanges {

  displayedColumns: string[] = ['product', 'description','account', 'quantity', 'unitPrice', 'taxes', 'amount', 'actions'];
  taxDetail:Map<string, any>  = new Map<string, any>();
	@ViewChild(MatPaginator, {static: false}) paginator: MatPaginator;
  @ViewChild(MatSort, {static: false}) sort: MatSort;
  @ViewChild(MatTable, {static: false}) table: MatTable<ElementContentEditable>;

  @Output() outputInvoiceLines = new EventEmitter<Array<InvoiceLine>>();
  @Output() selectedTaxesModified = new EventEmitter<any>();
  @Output() finalAmountModified = new EventEmitter<any>();

  @Input() readonly: boolean = false;
  @Input() invoiceLines?: Array<InvoiceLine> = [];

  constructor(
    private dialog: MatDialog,
  ) { }

  ngOnInit() {}

  ngOnChanges(changes: {[propKey: string]: SimpleChange}){
    let log: string[] = [];
    for (let propName in changes) {
      let changedProp = changes[propName];
      if(propName==="invoiceLines" && changedProp.currentValue!==undefined && changedProp.currentValue.length>0){
        this.table.renderRows();
        this.calculateFinalAmount();
      }
    }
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
    var selectedTaxesAndDetail = new Map<string, any>();
    var result = {
      totalAmount: 0.0,
      totalTax: 0.0,
      amountWithoutTax:0.0
    };   
    this.invoiceLines.forEach((invoiceLine: InvoiceLine)=>{
      result.amountWithoutTax = result.amountWithoutTax+invoiceLine.amount;
      result.totalTax = result.totalTax+invoiceLine.totalTax;
    });
    result.totalAmount = result.amountWithoutTax + result.totalTax;
    this.finalAmountModified.emit(result);
    var taxDetailArr=[];
    this.getTaxGrouping();    
    this.taxDetail.forEach((value: any, key: string)=>{
      taxDetailArr.push(value);
    });
    this.selectedTaxesModified.emit(taxDetailArr);
    this.outputInvoiceLines.emit(this.invoiceLines);
  }

  getTaxGrouping(){
    this.taxDetail.clear();
    this.calculateTaxes();
  }

  calculateTaxes(){
    this.invoiceLines.forEach((invoiceLine: InvoiceLine)=>{
      var baseAmount = invoiceLine.unitPrice;    
      var taxAmount:number = 0.0;
      var unitAmountAfterTax = invoiceLine.unitPrice;
      invoiceLine.taxes.forEach(tax=>{
        if(tax.computation==="fixed"){
          taxAmount = tax.value;
        }else if(tax.computation==="pricePercentage"){
          taxAmount = tax.value*baseAmount/100;
        }else if(tax.computation==="pricePercentageTaxIncluded"){
          taxAmount = (baseAmount+tax.value*baseAmount/100)*tax.value/100;
        }else if(tax.computation==="groupOfTaxes"){
    
        }
        if(tax.includedInPrice){
          unitAmountAfterTax -= taxAmount;
        }
        if(tax.affectBaseOfSubsequentTax){
          if(!tax.includedInPrice){
            baseAmount = baseAmount + taxAmount;
          }else{
            baseAmount = baseAmount - taxAmount;
          }
        }
        if(this.taxDetail.has(tax.id)){
          var newAmount = this.taxDetail.get(tax.id).amount + taxAmount;
          var temp = {
            tax: tax,
            amount: newAmount
          };
          this.taxDetail.set(tax.id, temp);
        }else{
          this.taxDetail.set(tax.id, {
            tax: tax,
            amount: taxAmount
          });
        }
      });
    });
  }
}
