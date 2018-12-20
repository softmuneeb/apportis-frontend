import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http/';
import { Ng4LoadingSpinnerModule } from 'ng4-loading-spinner';
import { TokenInterceptor } from './common/token-interceptor';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatDatepickerModule, MatInputModule, MatNativeDateModule, MatSelectModule, MatTableModule } from '@angular/material';
import { MatIconModule } from '@angular/material/icon';
import { DatePipe } from '@angular/common';

import { HomeModule } from './home';
import { AppComponent } from './app.component';
import { AppRoutes } from './app.routes';
import { LandingScreenComponent } from './landing-screen';
import { ApportisCommonModule } from './common';

@NgModule({
  declarations: [
    AppComponent,
    LandingScreenComponent
  ],
  imports: [
    HomeModule,
    ApportisCommonModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatTableModule,
    MatIconModule,
    BrowserModule,
    RouterModule.forRoot(AppRoutes),
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    Ng4LoadingSpinnerModule.forRoot(),
    BrowserAnimationsModule,
    NgbModule,
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory
    })
  ],
  providers: [
    [DatePipe],
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
