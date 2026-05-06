import { enableProdMode, provideZoneChangeDetection } from '@angular/core';


import { environment } from './environments/environment';
import { AppComponent } from './app/app.component';
import { bootstrapApplication, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { appConfig } from "./app/app.config";

if (environment.production) {
  enableProdMode();
}


bootstrapApplication(AppComponent, { ...appConfig, providers: [provideZoneChangeDetection(), ...appConfig.providers, provideClientHydration(withEventReplay())] })
  .catch(err => console.error(err));

