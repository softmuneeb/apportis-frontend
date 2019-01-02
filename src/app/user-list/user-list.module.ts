import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserListComponent } from './user-list.component';
import { routing } from './user-list.routing';
import { VideoCallService } from '../common/video-call.service';
import { ApportisCommonModule } from '../common';
import { FormsModule } from '@angular/forms';
import { NewUserComponent } from './new-user/new-user.component';

@NgModule({
    declarations: [
        UserListComponent,
        NewUserComponent,
    ],
    imports: [
        CommonModule,
        routing,
        ApportisCommonModule,
        FormsModule
    ],
    exports: [],
    providers: [
    ],
})

export class UserListModule { }
