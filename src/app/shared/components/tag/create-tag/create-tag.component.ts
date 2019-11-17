import { Component, OnInit, Inject } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material'; 
import { NotifierService } from 'angular-notifier';
import { TagService } from '../tag.service';
import { Tag } from '../tag';

@Component({
  selector: 'app-create-tag',
  templateUrl: './create-tag.component.html',
  styleUrls: ['./create-tag.component.scss']
})
export class CreateTagComponent implements OnInit {

  tagForm: FormGroup;
  tag: Tag = new Tag();

  constructor(
    private fb: FormBuilder,
    private tagService: TagService,
    private dialogRef: MatDialogRef<CreateTagComponent>,
    private notifier: NotifierService,
    @Inject(MAT_DIALOG_DATA)private data: any
  ) { }

  ngOnInit() {
    this.tagForm = this.fb.group({
      name: ['', [Validators.required]],
      type: ['', [Validators.required]]
    });

    if(this.data.tag){
      this.tag = this.data.tag;
      this.tagForm.get("name").setValue(this.tag.name);
    }else{
      this.tag.type = this.data.type;
    }
  }

  saveTag(){
    this.tag.name = this.tagForm.get("name").value;
    this.tag.type = this.tagForm.get("type").value;
    if(!this.tag.id){
      this.tagService.addTag(this.tag).subscribe((res)=>{
        this.tag = res;
        this.tag.type = this.data.type;
        this.notifier.notify("success", "Tag created successfully");
      });
    }else{
      this.tagService.updateTag(this.tag).subscribe((res)=>{
        this.tag = res;
        this.tag.type = this.data.type;
        this.notifier.notify("success", "Tag updated successfully");
      });
    }
    this.reset();
  }

  reset(){
    this.tag.name = undefined;
    this.tag.id = undefined;
    this.tagForm.get("name").setValue(null);
  }

  saveAndClose(){
    this.saveTag();
    this.discard();
  }

  discard(){
    this.dialogRef.close();
  }
}
