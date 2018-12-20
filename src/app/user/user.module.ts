import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileComponent, ProfileImgComponent } from './profile';
import { userRouting } from './user.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
    declarations: [
        ProfileComponent
        , ProfileImgComponent
    ],
    imports: [
        CommonModule,
        userRouting,
        FormsModule,
        ReactiveFormsModule
    ],
    exports: [],
    providers: [],
})
export class UserModule { }
