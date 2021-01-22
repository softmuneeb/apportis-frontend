import { Routes, RouterModule, } from '@angular/router';
import { SigninComponent } from './signin/signin.component';
import { ModuleWithProviders } from '@angular/core';
import { NewPasswordComponent } from './new-password/new-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { RedirectComponent } from './redirect/redirect.component';
import { ErrorPageComponent } from './error-page/error-page.component';
import { SignupComponent } from './signup/signup.component';
import { SignupCaseQuestionAnswerComponent } from './signup-case-question-answer/signup-case-question-answer.component';
import { AnonymousGuard } from '../common/anonymous.guard';

const routes: Routes = [
    { path: 'signin', component: SigninComponent,canActivate:[AnonymousGuard] },
    { path: 'newpassword', component: NewPasswordComponent,canActivate:[AnonymousGuard]},
    { path: 'resetpassword', component: ResetPasswordComponent,canActivate:[AnonymousGuard]},
    { path: 'redirect', component: RedirectComponent},
    { path: 'error', component: ErrorPageComponent},
    {path:'signup',component:SignupComponent,canActivate:[AnonymousGuard]},
    {path:'signup/case-questions',component:SignupCaseQuestionAnswerComponent,canActivate:[AnonymousGuard]}


]

export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);