import { Component, OnInit } from '@angular/core';
import { PartnerService } from './partner.service'
import { Partner } from './partner';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-partner',
  templateUrl: './partner.component.html',
  styleUrls: ['./partner.component.scss']
})
export class PartnerComponent implements OnInit {

  partners: Array<Partner>=[];
  partnerType: string;

  constructor(
    private partnerService: PartnerService,
    private route: ActivatedRoute
  ) {
    route.params.subscribe((params) =>{
      var criteria = {};
      if(params.type && params.type.match("customer")){
        criteria['isCustomer'] = true;
      } else if(params.type && params.type.match("vendor")){
        criteria['isSupplier'] = true;
      }
      this.partnerType = params.type;
      this.partnerService.getPartners(criteria).subscribe((res)=>{
        this.partners = res;
      });
    })
  }

  ngOnInit() {
  }
}
