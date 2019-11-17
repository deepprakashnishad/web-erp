import {Router, RoutesRecognized} from '@angular/router';
import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  isSidenav: boolean;
  constructor(
  	private router: Router,
  ) {}

  ngOnInit() {
  	this.router.events.subscribe((data) => {
      if (data instanceof RoutesRecognized) {
        if(data.state.root.firstChild.data.isSidenav !== undefined){
        	this.isSidenav = data.state.root.firstChild.data.isSidenav;
        }else{
        	this.isSidenav = true;
        }
      }
    });
  }
}
