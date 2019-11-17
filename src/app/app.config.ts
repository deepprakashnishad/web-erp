import { InjectionToken } from '@angular/core';
import { environment } from './../environments/environment'


export let APP_CONFIG = new InjectionToken<IAppConfig>('app.config');

export interface IAppConfig {
    BASE_URL: string;
    USER_LOGIN_COMPONENT_URL: string;
    LOGIN_URL: string;
}

export const AppConfig: IAppConfig = {
  BASE_URL: environment.baseurl,
  USER_LOGIN_COMPONENT_URL: environment.baseurl + '/UserLogin',
  LOGIN_URL: environment.baseurl + '/UserLogin/login',
};
