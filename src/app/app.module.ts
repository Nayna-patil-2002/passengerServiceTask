import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { PassengerdashboardComponent } from './component/passengerdashboard/passengerdashboard.component';

import { PassengercountComponent } from './component/passengercount/passengercount.component';
import { PassengercardComponent } from './component/passengercard/passengercard.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material.module/material/material.module';
import { PostFormComponent } from './component/product/post-form/post-form.component';
import { PostcardComponent } from './component/product/postcard/postcard.component';
import { PostdashboardComponent } from './component/product/postdashboard/postdashboard.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    PassengerdashboardComponent,
    
    PassengercountComponent,
         PassengercardComponent,
         PostFormComponent,
         PostcardComponent,
         PostdashboardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
