import { Component, OnInit } from '@angular/core';
import { PartnerService } from './partner.service'
import { Partner } from './partner';

@Component({
  selector: 'app-partner',
  templateUrl: './partner.component.html',
  styleUrls: ['./partner.component.scss']
})
export class PartnerComponent implements OnInit {

	partners: Array<Partner>=[];

  constructor(
  	private partnerService: PartnerService
  ) { }

  ngOnInit() {
  	this.partnerService.getPartners().subscribe((res)=>{
  		this.partners = res;
  	});
  }
}
