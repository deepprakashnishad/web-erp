import { Component, OnInit } from '@angular/core';
import { BankService } from './bank.service'
import { Bank } from './bank';

@Component({
  selector: 'app-bank',
  templateUrl: './bank.component.html',
  styleUrls: ['./bank.component.scss']
})
export class BankComponent implements OnInit {

	banks: Array<Bank>;

  constructor(
  	private bankService: BankService
  ) { }

  ngOnInit() {
    this.banks = [];
  	this.bankService.getBanks().subscribe((res)=>{
  		this.banks = res;
  		console.log(this.banks[0]);
  	});
  }

  delete(bank, index){
    this.bankService.deleteBank(bank.ifsc)
      .subscribe((res)=>{
      this.banks.splice(index,1);
    });
  }
}
