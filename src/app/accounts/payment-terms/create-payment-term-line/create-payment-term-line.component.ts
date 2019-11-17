import { Component, OnInit, Output, Input, Inject, EventEmitter } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatSnackBar } from '@angular/material';
import { PaymentTermLine } from './../payment-term-line';

@Component({
  selector: 'app-create-payment-term-line',
  templateUrl: './create-payment-term-line.component.html',
  styleUrls: ['./create-payment-term-line.component.scss']
})
export class CreatePaymentTermLineComponent implements OnInit {

 	paymentTermLineForm: FormGroup;
 	paymentTermLine: PaymentTermLine;
 	dueType: string;
 	option: string;

 	@Output() onPaymentTermLineSaved = new EventEmitter<any>();

	constructor(
	  	private fb: FormBuilder,
	  	public snackBar: MatSnackBar,
	  	public dialogRef: MatDialogRef<CreatePaymentTermLineComponent>,
    	@Inject(MAT_DIALOG_DATA) public data: any
	) { }

	ngOnInit() {
	  	this.paymentTermLineForm = this.fb.group({
	  		dueType:['', [Validators.required]],
	  		option:['', [Validators.required]],
	  		days:['0'],
	  		amountValue: ['0'],
	  		sequence: ['']
	  	});
	  	this.setForm();
	}

	setForm(){
		this.dueType = this.data.dueType;
		this.option = this.data.option;
		this.paymentTermLineForm.get("sequence").setValue(this.data.sequence);
		this.paymentTermLineForm.get("dueType").setValue(this.data.dueType);
		this.paymentTermLineForm.get("option").setValue(this.data.option);
		this.paymentTermLineForm.get("days").setValue(this.data.days);
		this.paymentTermLineForm.get("amountValue").setValue(this.data.amountValue);
	}

	resetForm(){
		var seq = this.paymentTermLineForm.get("sequence").value;
		this.paymentTermLineForm.get("sequence").setValue(++seq);
		this.paymentTermLineForm.get("dueType").setValue(null);
		this.paymentTermLineForm.get("option").setValue(null);
		this.paymentTermLineForm.get("days").setValue('0');
		this.paymentTermLineForm.get("amountValue").setValue('0');
	}

	saveAndClose(){
		this.save();
		this.closeDialog();
	}

	saveAndCreateNew(){
		this.save();
		this.resetForm();
	}

	closeDialog(){
		this.dialogRef.close();
	}

	save(){
		this.paymentTermLine = this.paymentTermLineForm.value;
		if(this.paymentTermLine.dueType===null || this.paymentTermLine.option===null){
			return;
		}
		this.onPaymentTermLineSaved.emit(this.paymentTermLine);
	}

	openSnackBar(message: string, action: string) {
	    this.snackBar.open(message, action, {
	      duration: 5000
	    });
	}
}
