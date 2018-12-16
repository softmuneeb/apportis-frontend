import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { SigninComponent } from './signin/signin.component';
import { SigninFormComponent } from './signin-form/signin-form.component';
import { AppRoutes } from './app.routes';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http/';
import { SignupComponent } from './signup/signup.component';
import { SignupFormComponent } from './signup-form/signup-form.component';
import { FooterComponent } from './footer/footer.component';
import { HomeComponent } from './home/home.component';
import { TopMenuComponent } from './top-menu/top-menu.component';
import { PatientDashboardComponent } from './dashboard/patient-dashboard/patient-dashboard.component';
import { LandingScreenComponent } from './landing-screen/landing-screen.component';
import { GetHelpComponent } from './get-help/get-help.component';
import { ProfileComponent } from './profile/profile.component';
import { Ng4LoadingSpinnerModule} from 'ng4-loading-spinner';
import { TokenInterceptor } from './services/token-interceptor';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { CalendarViewComponent } from './calendar-view/calendar-view.component';
import { CalendarHeaderComponent } from './calendar-view/calendar-header/calendar-header.component';
import { ScheduleComponent } from './schedule/schedule.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatDatepickerModule, MatInputModule, MatNativeDateModule, MatSelectModule,  MatTableModule } from '@angular/material';
import {MatIconModule} from '@angular/material/icon';
import { DatePipe } from '@angular/common';
import { ProfileImgComponent } from './profile/profile-img/profile-img.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ClinicianDashboardComponent } from './dashboard/clinician-dashboard/clinician-dashboard.component';
import { ClinicianSignupComponent } from './clinician-signup/clinician-signup.component';
import { ClinicianSignupFormComponent } from './clinician-signup-form/clinician-signup-form.component';


@NgModule({
  declarations: [
    AppComponent,
    SigninComponent,
    SigninFormComponent,
    SignupComponent,
    SignupFormComponent,
    FooterComponent,
    HomeComponent,
    TopMenuComponent,
    PatientDashboardComponent,
    LandingScreenComponent,
    GetHelpComponent,
    ProfileComponent,
    CalendarViewComponent,
    CalendarHeaderComponent,
    ScheduleComponent,
    ProfileImgComponent,
    DashboardComponent,
    ClinicianDashboardComponent,
    ClinicianSignupComponent,
    ClinicianSignupFormComponent,
  ],
  imports: [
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
