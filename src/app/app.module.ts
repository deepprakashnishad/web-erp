import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { MaterialModule } from './material.module'
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { FlexLayoutModule } from "@angular/flex-layout";
import {APP_CONFIG, AppConfig} from './app.config';
import { DialogService } from './dialog.service'
import { httpInterceptorProviders } from './core/components/http-interceptors/index';

import { AppComponent } from './app.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './core/components/login/login.component';
import { PageNotFoundComponent } from './core/components/page-not-found/page-not-found.component';
import { HomeComponent } from './home/home.component';
import { ProgressSpinnerComponent } from './core/components/progress-spinner/progress-spinner.component';
import { LayoutModule } from '@angular/cdk/layout';
import {NotifierModule, NotifierOptions, NotifierService} from 'angular-notifier';
import { NavComponent } from './core/components/nav/nav.component';
import { SidenavComponent } from './core/components/sidenav/sidenav.component';
import { FooterComponent } from './core/components/footer/footer.component';
import { environment } from 'src/environments/environment';

const notifierDefaultOptions: NotifierOptions = {
  position: {
      horizontal: {
          position: "right",
          distance: 12
      },
      vertical: {
          position: "bottom",
          distance: 12,
          gap: 10
      }
  },
  theme: "material",
  behaviour: {
      autoHide: 3000,
      onClick: false,
      onMouseover: "pauseAutoHide",
      showDismissButton: true,
      stacking: 4
  },
  animations: {
      enabled: true,
      show: {
          preset: "slide",
          speed: 300,
          easing: "ease"
      },
      hide: {
          preset: "fade",
          speed: 1000,
          easing: "ease",
      },
      shift: {
          speed: 300,
          easing: "ease"
      },
      overlap: 150
  }
};

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    LoginComponent,
    PageNotFoundComponent,
    HomeComponent,
    ProgressSpinnerComponent,
    NavComponent,
    SidenavComponent,
    FooterComponent,
  ],
  imports: [
    BrowserModule,
    FlexLayoutModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    LayoutModule,
    NotifierModule.withConfig(notifierDefaultOptions), //default, info, success, error, warning
    MaterialModule,
    AppRoutingModule,
  ],

  schemas: [NO_ERRORS_SCHEMA],
  
  providers: [
    httpInterceptorProviders, 
    DialogService, 
    NotifierService,
    {provide: APP_CONFIG, useValue: AppConfig}
  ],

  bootstrap: [AppComponent]
})
export class AppModule { }
