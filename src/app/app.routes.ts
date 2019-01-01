import { Routes, } from '@angular/router';
import { LandingScreenComponent } from './landing-screen/landing-screen.component'
import { ClinicListComponent } from './clinic-list/clinic-list.component';

export const AppRoutes: Routes = [
    { path: '', redirectTo: '/index', pathMatch: 'full' },
    { path: 'index', component: LandingScreenComponent },
    { path: '', loadChildren: './login/login.module#LoginModule' },
]

