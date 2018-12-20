import { Routes, } from '@angular/router';
import { LandingScreenComponent } from './landing-screen/landing-screen.component'

export const AppRoutes: Routes = [
    { path: '', redirectTo: '/landing-screen', pathMatch: 'full' },
    { path: 'landing-screen', component: LandingScreenComponent },
    { path: '', loadChildren: './login/login.module#LoginModule' }
]

