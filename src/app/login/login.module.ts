import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SigninComponent } from './signin';
import { routing } from './login.routes';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
    declarations: [
        SigninComponent
    ],
    imports: [
        CommonModule
        , routing
        , FormsModule
        , ReactiveFormsModule
    ],
    exports: [],
    providers: [],
})
export class LoginModule {

}