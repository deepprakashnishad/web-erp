import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { TaxGroup } from '../tax-group';
import { AccountsService } from '../../accounts.service';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-create-tax-group',
  templateUrl: './create-tax-group.component.html',
  styleUrls: ['./create-tax-group.component.scss']
})
export class CreateTaxGroupComponent implements OnInit {

  taxGroupForm: FormGroup;
  taxGroup: TaxGroup = new TaxGroup();

  constructor(
    private dialogRef: MatDialogRef<CreateTaxGroupComponent>,
    private fb: FormBuilder,
    private accountService: AccountsService,
    private notifierService: NotifierService,
    @Inject(MAT_DIALOG_DATA)private data: any
  ) { }

  ngOnInit() {
    this.taxGroupForm = this.fb.group({
      name: ['', [Validators.required]],
      sequence:['', [Validators.required]]
    });

    if(this.data.selectedTaxGroup){
      this.taxGroup = this.data.selectedTaxGroup;
      this.taxGroupForm.get("name").setValue(this.taxGroup.name);
      this.taxGroupForm.get("sequence").setValue(this.taxGroup.sequence);
    }
  }

  save(){
    this.taxGroup.name = this.taxGroupForm.get("name").value;
    this.taxGroup.sequence = this.taxGroupForm.get("sequence").value;

    if(!this.taxGroup.id){
      this.accountService.addTaxGroup(this.taxGroup).subscribe((res)=>{
        this.notifierService.notify("success", "Tax Group created successfully");
        this.taxGroup = res;
        this.dialogRef.close(this.taxGroup);
      });
    }else{
      this.accountService.updateTaxGroup(this.taxGroup).subscribe((res)=>{
        this.notifierService.notify("success", "Tax Group updated successfully");
        this.taxGroup = res;
        this.dialogRef.close(this.taxGroup);
      });
    }
  }

  discard(){
    this.dialogRef.close();
  }
}
