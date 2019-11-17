import { MediaMatcher } from '@angular/cdk/layout';
import { Component,OnDestroy, OnInit, HostBinding, ChangeDetectorRef } from '@angular/core';
import {Router, RoutesRecognized, ActivationEnd} from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.scss']
})
export class SidenavComponent implements OnInit {

  mobileQuery: MediaQueryList;

	title="ERP";

  @HostBinding('class.is-open')
  isOpen = true;

  private _mobileQueryListener: () => void;

  constructor(
    changeDetectorRef: ChangeDetectorRef,
  	private router: Router,
    private titleService: Title,
    media: MediaMatcher,
  ) {
    this.mobileQuery = media.matchMedia('(max-width: 600px)');
    this._mobileQueryListener = () => changeDetectorRef.detectChanges();
    this.mobileQuery.addListener(this._mobileQueryListener);
  }

  ngOnInit() {
  	this.router.events.subscribe((data) => {
        if (data instanceof RoutesRecognized) { 
          this.title = data.state.root.firstChild.data.title;
          this.titleService.setTitle(this.title);
        }        
    });
  }

  ngOnDestroy(): void {
    this.mobileQuery.removeListener(this._mobileQueryListener);
  }

  toggle() {
  	this.isOpen = !this.isOpen;
  }
}
