import { Routes, RouterModule, } from '@angular/router';
import { SigninComponent } from './signin/signin.component';
import { ModuleWithProviders } from '@angular/core';
import { NewPasswordComponent } from './new-password/new-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { RedirectComponent } from './redirect/redirect.component';

const routes: Routes = [
    { path: 'signin', component: SigninComponent },
    { path: 'newpassword', component: NewPasswordComponent},
    { path: 'resetpassword', component: ResetPasswordComponent},
    { path: 'redirect', component: RedirectComponent}
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);