import { Component, OnInit, Input, Inject } from '@angular/core';
import {MatDialog, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { Address } from './address';
import { AddressService } from './address.service';
import { CreateAddressComponent } from './create-address/create-address.component';


@Component({
  selector: 'app-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.scss']
})
export class AddressComponent implements OnInit {

	public mAddress: Address;
	public addresses: Array<Address>;

	@Input() addressOwner: string;

	constructor(
		private addressService: AddressService,
		private dialog: MatDialog,
	) { }
	
	ngOnInit() {
		this.mAddress = new Address();
		this.mAddress.owner = this.addressOwner;
		console.log(this.mAddress);
		this.addressService.getAddress({owner: this.addressOwner})
			.subscribe((res)=> {
				this.addresses = res;
			});
	}

	onAddressSaved(event){
		console.log(event);
	}

	openCreateAddressDialog(selectedAddress, index){
	    const dialogRef = this.dialog.open(CreateAddressComponent, {
	      width: '350px',
	      data: selectedAddress
	    });

	    dialogRef.afterClosed().subscribe(result => {
	      console.log(result);
	      if(result !==undefined){
	      	console.log(index);
	   		if(index === -1){
	   			this.addresses.push(result);
	   		}else{
	   			this.addresses[index] = result;
	   		}
	      }
	    });
	}

	delete(address,index){
		console.log(index);
		this.addressService.deleteAddress(address.id)
			.subscribe((res)=>{
				this.addresses.splice(index, 1);
			});
	}
}
