import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BankAccount } from './../bank-account';
import { BankService } from './../bank.service';

@Component({
  selector: 'app-list-bank-account',
  templateUrl: './list-bank-account.component.html',
  styleUrls: ['./list-bank-account.component.scss']
})
export class ListBankAccountComponent implements OnInit {

	accountUserType: string;
	accountUserId: string;
	bankAccounts: Array<BankAccount>=[];

  constructor(
  	private bankService: BankService,
  	private route: ActivatedRoute,
  ) { }

  ngOnInit() {
  	this.accountUserType = this.route.snapshot.paramMap.get("accountUserType");
  	this.accountUserId = this.route.snapshot.paramMap.get("accountUserId");
  	this.getBankAccounts();
  }

  getBankAccounts(){
  	this.bankService.getBankAccounts({accountUserType: this.accountUserType, accountUserId: this.accountUserId})
  	.subscribe((res)=>this.bankAccounts = res);
  }

}
