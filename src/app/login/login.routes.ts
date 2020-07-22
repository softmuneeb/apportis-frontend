import { Routes, RouterModule, } from '@angular/router';
import { SigninComponent } from './signin/signin.component';
import { ModuleWithProviders } from '@angular/core';
import { NewPasswordComponent } from './new-password/new-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { RedirectComponent } from './redirect/redirect.component';
import { ErrorPageComponent } from './error-page/error-page.component';
import { SignupComponent } from './signup/signup.component';
import { SignupCaseQuestionAnswerComponent } from './signup-case-question-answer/signup-case-question-answer.component';

const routes: Routes = [
    { path: 'signin', component: SigninComponent },
    { path: 'newpassword', component: NewPasswordComponent},
    { path: 'resetpassword', component: ResetPasswordComponent},
    { path: 'redirect', component: RedirectComponent},
    { path: 'error', component: ErrorPageComponent},
    {path:'signup',component:SignupComponent},
    {path:'signup/case-questions',component:SignupCaseQuestionAnswerComponent}


]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);