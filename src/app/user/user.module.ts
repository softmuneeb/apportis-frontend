import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileComponent, ProfileImgComponent } from './profile';
import { userRouting } from './user.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserListComponent } from './user-list/user-list.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ApportisCommonModule } from "../common";

@NgModule({
    declarations: [
        ProfileComponent
        , ProfileImgComponent,
        UserListComponent,
        EditUserComponent
    ],
    imports: [
        CommonModule,
        userRouting,
        FormsModule,
        ReactiveFormsModule,
        MatTableModule,
        MatCheckboxModule,
        ApportisCommonModule
    ],
    exports: [],
    providers: [],
})
export class UserModule { }
