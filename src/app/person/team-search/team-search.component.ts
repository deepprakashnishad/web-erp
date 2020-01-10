import { 
  Component, 
  OnInit, 
  Output, 
  Input,
  ViewChild, 
  EventEmitter,
  SimpleChange 
} from '@angular/core';
import {FormControl} from '@angular/forms';
import { MatAutocompleteTrigger, MatDialog, MatDialogRef, MatSnackBar } from '@angular/material';
import {PersonService} from './../person.service';
import {Team} from './../team';
import { TeamAddEditComponent } from './../team-add-edit/team-add-edit.component';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-team-search',
  templateUrl: './team-search.component.html',
  styleUrls: ['./team-search.component.scss']
})
export class TeamSearchComponent implements OnInit {

  mControl = new FormControl();
  @Input() disabled: boolean = false;
   @Input() placeholder?: string = "Select Team";
  @Input() selectedTeam: Team;

	@Output() teamSelected = new EventEmitter<Team>();

	@ViewChild(MatAutocompleteTrigger, {static: false}) trigger;

  filteredTeams: Array<Team>;

  constructor(
  	private personService: PersonService,
    public snackBar: MatSnackBar,
    private notifier: NotifierService,
    private dialog: MatDialog,
  ) { }

  ngOnInit() {
  	this.mControl.valueChanges.subscribe(val => {
      if(typeof val === "string"){
        this.personService.fetchFilteredTeamList(val)
        .subscribe((teamList)=>{
          this.filteredTeams = teamList;
        });
      }
  	});
  }

  onFocus(){
    this.trigger._onChange(""); 
    this.trigger.openPanel();
  }

  selected($event){
    if($event.option.value.role===null){
      $event.option.value.role = {id:undefined, name: "", description:""}
    }
    this.selectedTeam = $event.option.value;
  	this.teamSelected.emit($event.option.value);
  }

  displayFn(item: any): string | undefined{
    return item?item.name:undefined
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}) {
    for (let propName in changes) {
      if(propName==="selectedTeam" && changes['selectedTeam'].currentValue !== undefined){
        console.log(changes['selectedTeam'].currentValue);
        this.mControl.setValue(changes['selectedTeam'].currentValue);
      } 
    }
  }

  onAddClick(){
    const dialogRef = this.dialog.open(TeamAddEditComponent, {
      width: "800px",
      height: "600px",
      data:{}
    });

    dialogRef.afterClosed().subscribe((result) => {
      if(result !== false){
        this.selectedTeam = result;
        this.teamSelected.emit(this.selectedTeam);
        this.notifier.notify("success", this.selectedTeam.name+" created successfully");
        this.mControl.setValue(this.selectedTeam);
      }
    });
  }

  onEditClick(){
    const dialogRef = this.dialog.open(TeamAddEditComponent, {
      width: "800px",
      height: "600px",
      data: {
        team: this.selectedTeam
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if(result){
        this.selectedTeam = result;
        this.teamSelected.emit(this.selectedTeam);
        this.notifier.notify("success", this.selectedTeam.name+" updated successfully");
        this.mControl.setValue(this.selectedTeam);
      }
      
    });
  }

  clearSelection(){
    this.selectedTeam = undefined;
    this.mControl.setValue(null);
  }
}
