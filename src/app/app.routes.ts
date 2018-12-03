import { Routes, RouterModule, ChildActivationEnd, ChildrenOutletContexts } from '@angular/router';
import { LandingScreenComponent } from './landing-screen/landing-screen.component'
import { SigninComponent } from './signin/signin.component';
import { SignupComponent } from './signup/signup.component';
import { HomeComponent } from './home/home.component';
import { AuthGuard } from './guards/auth.guard';
import { ProfileComponent } from './profile/profile.component';
import { ScheduleAppoinmentComponent } from './schedule-appoinment/schedule-appoinment.component';
import { AppointmentComponent } from './appointment/appointment.component';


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
}, {
    path: 'signup',
    component: SignupComponent
}, {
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
    component: ScheduleAppoinmentComponent
}, {
    path: 'appointment',
    canActivate: [AuthGuard],
    component: AppointmentComponent
}
]

