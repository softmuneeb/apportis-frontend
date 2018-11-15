import { Routes, RouterModule, ChildActivationEnd, ChildrenOutletContexts } from '@angular/router';
import { LandingScreenComponent } from './landing-screen/landing-screen.component'
import { SigninComponent } from './signin/signin.component';
import { SignupComponent } from './signup/signup.component';
import { HomeComponent } from './home/home.component';
import { AuthGuard } from './guards/auth.guard';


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
    component: HomeComponent
}]

