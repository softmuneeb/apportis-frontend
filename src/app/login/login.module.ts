import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SigninComponent } from './signin';
import { loginRoutes } from './login.routes';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NewPasswordComponent } from './new-password/new-password.component';
import { ApportisCommonModule } from '../common';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { RedirectComponent } from './redirect/redirect.component';
import { SecretcodePopupComponent } from './signin/secretcode-popup/secretcode-popup.component';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { ErrorPageComponent } from './error-page/error-page.component';
import { SignupComponent } from './signup/signup.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { SignupCaseQuestionAnswerComponent } from './signup-case-question-answer/signup-case-question-answer.component';
import { RouterModule } from '@angular/router';
import { PasswordComponent } from './password/password.component';

@NgModule({
    declarations: [
        SigninComponent,
        NewPasswordComponent,
        ResetPasswordComponent,
        RedirectComponent,
        SecretcodePopupComponent,
        ErrorPageComponent,
        SignupComponent,
        SignupCaseQuestionAnswerComponent,
        PasswordComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild(loginRoutes),
        FormsModule,
        ReactiveFormsModule,
        ApportisCommonModule,
        MatDividerModule,
        MatButtonModule,
        BsDatepickerModule.forRoot()

    ],
    exports: [],
    providers: [],
    entryComponents: [SecretcodePopupComponent]
})
export class LoginModule {

}