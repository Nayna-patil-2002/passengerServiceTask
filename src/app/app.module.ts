import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { PassengerdashboardComponent } from './component/passengerdashboard/passengerdashboard.component';

import { PassengercountComponent } from './component/passengercount/passengercount.component';
import { PassengercardComponent } from './component/passengercard/passengercard.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material.module/material/material.module';

@NgModule({
  declarations: [
    AppComponent,
    PassengerdashboardComponent,
    
    PassengercountComponent,
         PassengercardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
