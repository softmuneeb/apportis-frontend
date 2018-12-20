import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileComponent, ProfileImgComponent } from './profile';
import { userRouting } from './user.routing';

@NgModule({
    declarations: [
        ProfileComponent
        , ProfileImgComponent
    ],
    imports: [
        CommonModule,
        userRouting
    ],
    exports: [],
    providers: [],
})
export class UserModule { }
