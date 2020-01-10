import { Component, OnInit, OnDestroy, ViewChild, ElementRef, Renderer2 } from '@angular/core';

import { MatSidenav } from '@angular/material';

import { Subscription } from 'rxjs';

import { AuthenticationService } from '../../../authentication/authentication.service';



@Component({
  // tslint:disable-next-line:component-selector
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss']
})
export class NavComponent implements OnInit, OnDestroy {

  isAuthenticated: boolean=false;

  constructor( private authService: AuthenticationService,) {}

  public ngOnInit(): void {

    this.loadNavListItems();

    this.subscribe();
  }

  async loadNavListItems() {

    /*this.myWorkRoutes = await this.configService.get('my-work-routes');

    this.myWorkRoutes.forEach(route => {

      this.translate.get(route.title).subscribe(value => {
        route.title = value;
      });

    });

    this.customerRoutes = await this.configService.get('customer-routes');

    this.customerRoutes.forEach(route => {

      this.translate.get(route.title).subscribe(value => {
        route.title = value;
      });

    });*/

  }

  protected subscribe() {
    this.authService.isAuthenticated.subscribe((isAuthenticated)=>{
      this.isAuthenticated = isAuthenticated;
    });
  }

  protected unsubscribe() {

  }

  public onDragStart(event, identifier) {

    event.dataTransfer.setData('widgetIdentifier', identifier);

    event.dataTransfer.setData('text/plain', 'Drag Me Button');
    event.dataTransfer.dropEffect = 'move';
  }

  public ngOnDestroy() {
    this.unsubscribe();
  }

  signOut(){
    this.authService.logout();
  }
}