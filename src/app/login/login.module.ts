import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SigninComponent } from './signin';
import { routing } from './login.routes';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NewPasswordComponent } from './new-password/new-password.component';
import { ApportisCommonModule } from '../common';
import { ResetPasswordComponent } from './reset-password/reset-password.component';

@NgModule({
    declarations: [
        SigninComponent,
        NewPasswordComponent,
        ResetPasswordComponent
    ],
    imports: [
        CommonModule, 
        routing,
        FormsModule,
        ReactiveFormsModule,
        ApportisCommonModule,        
    ],
    exports: [],
    providers: [],
})
export class LoginModule {

}