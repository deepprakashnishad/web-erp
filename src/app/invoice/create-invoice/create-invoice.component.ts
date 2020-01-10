import { Component, OnInit, ViewChild, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InvoiceService } from '../invoice.service';
import { NotifierService } from 'angular-notifier';
import { MatPaginator, MatTable, MatSort, MatStepper, MatDialog } from '@angular/material';
import { Invoice } from '../invoice';
import { InvoiceLine } from '../invoice-line';
import { Router, ActivatedRoute } from '@angular/router';
import { RefundInvoiceComponent } from '../refund-invoice/refund-invoice.component';
import { Location } from '@angular/common';


@Component({
  selector: 'app-create-invoice',
  templateUrl: './create-invoice.component.html',
  styleUrls: ['./create-invoice.component.scss']
})
export class CreateInvoiceComponent implements OnInit, AfterViewInit {

  invoice: Invoice=new Invoice();
  draftInvoiceFormGroup: FormGroup;
  displayedColumns: string[] = ['description', 'account','amount'];
  @ViewChild("stepper", {static: false}) stepper: MatStepper;
	@ViewChild(MatPaginator, {static: false}) paginator: MatPaginator;
  @ViewChild(MatSort, {static: false}) sort: MatSort;
  @ViewChild("taxTable", {static: false}) table: MatTable<ElementContentEditable>;
  selectedTaxList: Array<any> = [];
  
  constructor(
    private fb: FormBuilder,
    private invoiceService: InvoiceService,
    private route: ActivatedRoute,
    private notifierService: NotifierService,
    private cdRef : ChangeDetectorRef,
    private dialog: MatDialog,
    private location: Location
  ) {

    route.params.subscribe(param=>{
      if(param.invoiceFor){
        this.invoice.invoiceFor = param.invoiceFor;
      }
    })

    this.draftInvoiceFormGroup = this.fb.group({
      invoiceDate: [(new Date()).toISOString(), [Validators.required]],
      termsAndConditions:[''],
      internalReference:['']
    });
  }

  ngOnInit() {
    var id = this.route.snapshot.paramMap.get("id");
    var invoiceFor = this.route.snapshot.paramMap.get("invoiceFor");
    if (id) { 
      this.invoiceService.getInvoicesByCriteria({id: id}).subscribe((res)=>{
        this.invoice=res[0];
        var temp = res[0].status;
        this.cdRef.detectChanges();
        this.setForm();
        this.invoice.status = temp;
        /* if(!this.invoice.status.match('Draft')){
          this.stepper.next();
        } */
      });
    }else{
      this.invoice = new Invoice();
      this.invoice.invoiceFor = invoiceFor;
    }
  }

  ngAfterViewInit(){
  }

  setForm(){
    this.draftInvoiceFormGroup.get("internalReference").setValue(this.invoice.internalReference);
    this.draftInvoiceFormGroup.get("termsAndConditions").setValue(this.invoice.termsAndConditions);
    this.draftInvoiceFormGroup.get("invoiceDate").setValue(this.invoice.invoiceDate);
    
  }

  salesPersonSelected(event){
    this.invoice.salesPerson = event;
  }

  salesTeamSelected(event){
    this.invoice.salesTeam = event;
  }

  finalAmountModified($event){
    this.invoice.status = "Draft";
    this.invoice.totalAmount = $event.totalAmount;
    this.invoice.dueAmount = $event.totalAmount;
    this.invoice.tax = $event.totalTax;
    this.invoice.amountWithoutTax = $event.amountWithoutTax;
  }

  fiscalPositionSelected(event){
    this.invoice.fiscalPositionId = event.id;
  }

  journalSelected(event){
    this.invoice.journalId = event.id;
  }

  accountSelected(event){
    this.invoice.accountId = event.id;
  }

  selectedTaxesModified(event){
    this.selectedTaxList = event;
    this.table.renderRows();
  }

  save(){
    this.invoice.termsAndConditions = this.draftInvoiceFormGroup.get("termsAndConditions").value;
    this.invoice.invoiceDate = this.draftInvoiceFormGroup.get("invoiceDate").value;
    this.invoice.internalReference = this.draftInvoiceFormGroup.get("internalReference").value; 
    if(this.invoice.id){
      this.invoiceService.updateInvoice(this.invoice).subscribe(res=>{
        this.invoice = res;
        this.notifierService.notify("success", "Invoice drafted successfully");
      });
    }else{
      this.invoiceService.addInvoice(this.invoice).subscribe(res=>{
        this.invoice.status = "draft";
        this.invoice = res;
        this.notifierService.notify("success", "Invoice draft updated successfully");
      });
    }
  }

  validate(){
    this.invoiceService.updateInvoice({id: this.invoice.id, status:"Open"}).subscribe(res=>{
      this.invoice.status = res.status;
      this.cdRef.detectChanges();
      this.notifierService.notify("success", "Invoice has been validated successfully");
      // this.stepper.next();
    });
  }

  sendByEmail(){
    alert("Function to be implemented");
  }

  refundInvoice(){
    const dialogRef = this.dialog.open(RefundInvoiceComponent, {
      width: "1000px",
      height: "500px",
      data:{
        invoice: this.invoice
      }
    });

    dialogRef.afterClosed().subscribe(res=>{

    });
  }

  registerPayment(){

  }

  discard(){
    this.location.back();
  }
}
