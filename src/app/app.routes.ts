import { Routes, RouterModule, ChildActivationEnd, ChildrenOutletContexts } from '@angular/router';
import { LandingScreenComponent } from './landing-screen/landing-screen.component'
import { SigninComponent } from './signin/signin.component';
import { SignupComponent } from './signup/signup.component';
import { HomeComponent } from './home/home.component';
import { AboutUsComponent} from './about-us/about-us.component'
import { BlogComponent} from './blog/blog.component'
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
}, {
    path: 'about-us',
    component: AboutUsComponent,
}, {
    path: 'blog',
    component: BlogComponent,
}]

