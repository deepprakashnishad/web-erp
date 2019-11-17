import { Component, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { PartnerService } from './../partner.service';
import { Partner } from './../partner';
import { MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material';

@Component({
  selector: 'app-partner-search',
  templateUrl: './partner-search.component.html',
  styleUrls: ['./partner-search.component.scss']
})
export class PartnerSearchComponent implements OnInit {

  selectedPartner: Partner;
  @Output() selected = new EventEmitter<Partner>()
  mControl = new FormControl();
  partners: Array<Partner>
  itemFilteredList: Observable<Partner[]>
  @ViewChild(MatAutocompleteTrigger, {static: false}) trigger;


  constructor(private partnerService: PartnerService,) { }

  ngOnInit() {
    this.partnerService.getPartners().subscribe(partners => this.partners = partners)
    this.itemFilteredList = this.mControl.valueChanges.pipe(
    startWith(''),
    map((filterStr: string | null) => {
      if(filterStr){
        if(typeof filterStr==="string")
         return this._filter(filterStr, this.partners)
      }else{
        return this.partners
      }
    }))
  }

  onFocus(){
    this.trigger._onChange(""); 
    this.trigger.openPanel();
  }

  _filter(value:string, list: Array<any>): Array<any>{
    const filterValue = value.toLowerCase();
    return list.filter(option => option.name.toLowerCase().includes(filterValue)||option.displayName.toLowerCase().includes(filterValue));
  } 

  displayFn(item: any): string | undefined{
    return item?item.name:undefined
  }

  itemSelected(event: MatAutocompleteSelectedEvent): void {
    this.selectedPartner = event.option.value;
    this.selected.emit(event.option.value);
  }
}
