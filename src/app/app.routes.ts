import { Routes, } from '@angular/router';
import { LandingScreenComponent } from './landing-screen/landing-screen.component';
//import { ClinicComponent } from './clinic/cliniclist/cliniclist.component';

export const AppRoutes: Routes = [
    { path: '', redirectTo: '/app/dashboard', pathMatch: 'full' },
    { path: 'index', component: LandingScreenComponent },
    { path: '', loadChildren: './login/login.module#LoginModule' },
    { path: 'video', loadChildren: './video/video.module#VideoModule' },
]

