import { Routes, } from '@angular/router';
import { LandingScreenComponent } from './landing-screen/landing-screen.component'
import { SigninComponent } from './signin/signin.component';
import { SignupComponent } from './signup/signup.component';
import { HomeComponent } from './home/home.component';
import { AuthGuard } from './guards/auth.guard';
import { ProfileComponent } from './profile/profile.component';
import { ScheduleComponent } from './schedule/schedule.component';
import { Component } from '@angular/core';
import { ClinicianSignupComponent } from './clinician-signup/clinician-signup.component';



export const AppRoutes: Routes = [{
    path: '',
    redirectTo: '/landing-screen',
    pathMatch: 'full'
},
{
    path: 'landing-screen',
    component: LandingScreenComponent
},
{
    path: 'signin',
    component: SigninComponent
},
{
    path: 'signup',
    component: SignupComponent
}, {
    path: 'clinician-signup',
    component: ClinicianSignupComponent
},
{
    path: 'home',
    canActivate: [AuthGuard],
    component: HomeComponent,
}, {
    path: 'profile',
    canActivate: [AuthGuard],
    component: ProfileComponent
}, {
    path: 'schedule',
    canActivate: [AuthGuard],
    component: ScheduleComponent
}
]

