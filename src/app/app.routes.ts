import { Routes, RouterModule, ChildActivationEnd, ChildrenOutletContexts} from '@angular/router';
import { SigninComponent } from './signin/signin.component';
import { SignupComponent } from './signup/signup.component';

export const AppRoutes: Routes = [{
    path: '',
    redirectTo: '/signin',
    pathMatch: 'full'
},{
    path: 'signin',
    component: SigninComponent
},{
    path: 'signup',
    component: SignupComponent
}]

