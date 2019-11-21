import { Component, OnInit, Inject } from '@angular/core';
import { Team } from '../team';
import { NotifierService } from 'angular-notifier';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PersonService } from '../person.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';

@Component({
  selector: 'app-team-add-edit',
  templateUrl: './team-add-edit.component.html',
  styleUrls: ['./team-add-edit.component.scss']
})
export class TeamAddEditComponent implements OnInit {

  title: string = "Create New Team";
  team: Team = new Team();
  teamFormGroup: FormGroup;

  constructor(
    private notifier: NotifierService,
    fb: FormBuilder,
    private personService: PersonService,
    private dialogRef: MatDialogRef<TeamAddEditComponent>,
    @Inject(MAT_DIALOG_DATA)private data: any
  ) { 
    this.teamFormGroup = fb.group({
      name: ['',[Validators.required]],
      isQuotations: [true],
      isInvoices: [true]
    });

    if(data.title){
      this.title = data.title;
    }

    if(data.team){
      this.team = data.team;
      this.teamFormGroup.get("name").setValue(data.team.name);
    }
  }

  ngOnInit() {
  }

  teamLeaderSelected(event){
    this.team.teamLeader = event;
  }

  teamMemberSelected(event){
    if(!this.team.members.some((member)=>member.id===event.id)){
      this.team.members.push(event);
    }
    console.log(this.team.members);
  }

  removeMemberFromTeam(index){
    this.team.members.splice(index, 1);
  }

  discard(){
    this.dialogRef.close();
  }

  save(){
    this.team.name = this.teamFormGroup.get("name").value;
    if(this.team.id){
      this.personService.updateTeam(this.team).subscribe((res)=>{
        this.team = res;
        this.notifier.notify("success", `${this.team.name} updated successfully`);
        this.dialogRef.close(this.team);
      });
    }else{
      this.personService.addTeam(this.team).subscribe((res)=>{
        this.team = res;
        this.notifier.notify("success", `${this.team.name} created successfully`);
        this.dialogRef.close(this.team);
      });
    }    
  }
}
