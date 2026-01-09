import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';

// NOTE: Components are standalone, no need for declarations
import { AppComponent } from './app.component';

@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule,
    AppComponent   // import standalone AppComponent
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
