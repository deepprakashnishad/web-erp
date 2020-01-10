import { Component, OnInit, Output, EventEmitter, ViewChild, ChangeDetectorRef } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { CreatePaymentTermLineComponent } from './../create-payment-term-line/create-payment-term-line.component';
import { AccountsService } from './../../accounts.service';
import { PaymentTerm } from './../payment-term';
import { PaymentTermLine } from './../payment-term-line';
import { MatAutocompleteTrigger, MatDialog, MatDialogRef, MatSnackBar, MatTable } from '@angular/material';
import {CdkDragDrop, moveItemInArray, transferArrayItem, CdkDragHandle} from '@angular/cdk/drag-drop';
import { Location } from '@angular/common';

@Component({
  selector: 'app-create-payment-term',
  templateUrl: './create-payment-term.component.html',
  styleUrls: ['./create-payment-term.component.scss']
})
export class CreatePaymentTermComponent implements OnInit {

    @ViewChild(MatTable, {static: false}) table: MatTable<any>;

  	paymentTermForm: FormGroup;

  	paymentTerm: PaymentTerm;
    paymentTermLines: Array<PaymentTermLine>=[
      {
        'dueType': 'Percent',
        'days': 0,
        'option': 'followingMonthLastDate',
        'amountValue':10.0,
        'sequence':1,
        'createdBy':'',
        'modifiedBy':''
      },
      {
        'dueType': 'Balance',
        'days': 0,
        'option': 'followingMonthLastDate',
        'amountValue':0.0,
        'sequence':2,
        'createdBy':'',
        'modifiedBy':''
      }
    ];

    displayedColumns: string[] = ['handle','sequence', 'dueType', 'amountValue', 'days', 'option', 'actions'];

  	constructor(
  		private accountsService: AccountsService,
    	private formBuilder: FormBuilder,
    	private route: ActivatedRoute,
      public snackBar: MatSnackBar,
      private dialog: MatDialog,
      private cdr: ChangeDetectorRef,
      private location: Location
  	) {
      this.paymentTermForm = formBuilder.group({
        name: ['', [Validators.required]],
        description: [''],
        active: [true]
      });
    }

	ngOnInit() {
	    var id = this.route.snapshot.paramMap.get("id");
	    this.paymentTerm = new PaymentTerm(); 
	    if (id) { 
	      this.accountsService.getPaymentTerms({id: id}).subscribe((res)=>{
	        this.paymentTerm=res[0];
	        this.setForm();
	      });
	    } 
	}

  setForm(){
    this.paymentTermForm.get("name").setValue(this.paymentTerm.name);  
    this.paymentTermForm.get("description").setValue(this.paymentTerm.description);
    this.paymentTermForm.get("active").setValue(this.paymentTerm.active);
    this.paymentTermLines = this.paymentTerm.terms;
    this.paymentTerm.id = this.paymentTerm.id;
  }

  savePaymentTerm(){
    this.paymentTerm.name = this.paymentTermForm.get("name").value;
    this.paymentTerm.description = this.paymentTermForm.get("description").value;
    this.paymentTerm.active = this.paymentTermForm.get("active").value;
    this.paymentTerm.terms = this.paymentTermLines;
    if(this.paymentTerm.id==null || this.paymentTerm.id===undefined || this.paymentTerm.id==''){
      this.accountsService.addPaymentTerm(this.paymentTerm).subscribe((res)=>{
        this.paymentTerm=res;
        this.location.back();
      });    
    }else{
      this.accountsService.updatePaymentTerm(this.paymentTerm).subscribe((res)=>{
        this.paymentTerm=res;
        this.location.back();
      });
    }
    
  }

  openCreateTermLineDialog(paymentTermLine){
    if(paymentTermLine===null){
      paymentTermLine = {sequence: this.paymentTermLines.length + 1};
    }
    const dialogRef = this.dialog.open(CreatePaymentTermLineComponent, {
      height: '400px',
      width: '800px',
      data: paymentTermLine
    });

    dialogRef.componentInstance.onPaymentTermLineSaved.subscribe((data: any)=>{
      this.paymentTermLines.push(data);
      this.table.renderRows();
    });

    dialogRef.afterClosed().subscribe((result) => {
    });
  }

  deletePaymentTermLine(paymentTermLine){
    var index = paymentTermLine.sequence-1;
    this.paymentTermLines.splice(index, 1);
  }

  onListDrop(event: CdkDragDrop<PaymentTermLine[]>){
    const prevIndex = this.paymentTermLines.findIndex((d) => d === event.item.data);
    moveItemInArray(this.paymentTermLines, prevIndex, event.currentIndex);
    this.updateItemsSequence();
    this.table.renderRows();
    console.log(this.paymentTermLines);
  }

  updateItemsSequence(){
    for (var i = this.paymentTermLines.length - 1; i >= 0; i--) {
      this.paymentTermLines[i].sequence = i+1;
    }
  }

  discard(){
    this.location.back();
  }
}
