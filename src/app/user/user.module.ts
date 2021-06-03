import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileComponent, ProfileImgComponent } from './profile';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserListComponent } from './user-list/user-list.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ApportisCommonModule } from '../common';
import { ClinicianProfileComponent } from './profile/clinician-profile/clinician-profile.component';
import { LicenseComponent } from './profile/license/license.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ParticipantProfileComponent } from './profile/participant-profile/participant-profile.component';
import { AddNotesPopupComponent } from './profile/add-notes-popup/add-notes-popup.component';
import { CaseActionComponent } from './profile/case-action/case-action.component';
import { EditProfileComponent } from './profile/edit-profile/edit-profile.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { AddGeneralQuestionComponent } from './add-general-question/add-general-question.component';
import { MyLibraryModule } from '../my-library/my-library.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { userRoutes } from './user.routing';

@NgModule({
    declarations: [
        ProfileComponent,
        ProfileImgComponent,
        UserListComponent,
        EditUserComponent,
        ClinicianProfileComponent,
        LicenseComponent,
        ParticipantProfileComponent,
        AddNotesPopupComponent,
        CaseActionComponent,
        EditProfileComponent,
        AddGeneralQuestionComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild(userRoutes),
        FormsModule,
        ReactiveFormsModule,
        MatTableModule,
        MatCheckboxModule,
        ApportisCommonModule,
        NgbModule,
        BsDatepickerModule.forRoot(),
        MyLibraryModule,
        NgxPaginationModule
    ],
    exports: [ParticipantProfileComponent, AddGeneralQuestionComponent],
    providers: [],
    entryComponents: [
        LicenseComponent,
        AddNotesPopupComponent,
        CaseActionComponent,
        AddGeneralQuestionComponent
    ],
})
export class UserModule { }
