import { Component, OnInit, ViewChild, ChangeDetectorRef, Input, Inject } from '@angular/core';
import { MatPaginator, MatSort, MatDialog, MAT_DIALOG_DATA, MatTableDataSource} from '@angular/material';
import {TagService} from './tag.service';
import { DialogService } from '../../../shared/components/confirm-dialog/dialog.service';
import { Tag } from './tag';
import { CreateTagComponent } from './create-tag/create-tag.component';
import { NotifierService } from 'angular-notifier';


@Component({
  selector: 'app-tag',
  templateUrl: './tag.component.html',
  styleUrls: ['./tag.component.scss']
})
export class TagComponent implements OnInit {

	tags: Array<Tag> = [];
  displayedColumns: string[] = ["name", "type", "actions"];
  type?: string;
  criteria: any = {};
  dataSource: MatTableDataSource<Tag>;

  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor(
    private dialog: MatDialog,
  	private tagService: TagService,
    private cdr: ChangeDetectorRef,
    private notifier: NotifierService,
    @Inject(MAT_DIALOG_DATA) private data: any
  ) { }

  ngOnInit() {
    if(this.data.type){
      this.type = this.data.type;
      this.criteria = {type: this.data.type}
    }
    this.initializeTags();
  }

  initializeTags(){
    this.tagService.getTags(this.criteria).subscribe((res)=>{
      this.tags = res;
      this.dataSource = new MatTableDataSource(this.tags);
      this.cdr.detectChanges();
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  openCreateEditTagDialog(tag: Tag){
    const dialogRef = this.dialog.open(CreateTagComponent,{
      width: '400px',
      height: '400px',
      data: {
        type: this.type,
        tag: tag
      }
    })

    dialogRef.afterClosed().subscribe((res)=>{
      this.initializeTags();
    });
  }

  deleteTag(tagId: any){
    this.tagService.deleteTag(tagId).subscribe((res)=>{
      this.notifier.notify("success", "Tag has been deleted successfully.");
      this.initializeTags();
    })
  }
}
