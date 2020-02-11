import { Routes, } from '@angular/router';
import { LandingScreenComponent } from './landing-screen/landing-screen.component';
import { ClinicianVideoComponent } from './clinician-video/clinician-video.component';
//import { ClinicComponent } from './clinic/cliniclist/cliniclist.component';

export const AppRoutes: Routes = [
    { path: '', redirectTo: '/app/dashboard', pathMatch: 'full' },
    { path: 'index', component: LandingScreenComponent },
    { path: 'clinicianvideo',component:ClinicianVideoComponent},
    { path: '', loadChildren: './login/login.module#LoginModule' }
]

