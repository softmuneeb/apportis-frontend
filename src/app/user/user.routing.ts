import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { AuthGuard } from '../common';
import { ProfileComponent } from './profile';
import { UserListComponent } from './user-list/user-list.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { ClinicianProfileComponent } from './profile/clinician-profile/clinician-profile.component';
import { ParticipantProfileComponent } from './profile/participant-profile/participant-profile.component';
import { EditProfileComponent } from './profile/edit-profile/edit-profile.component';

const routes: Routes = [
    { path: '', component: UserListComponent},
    { path: 'edituser/:user-id', component: EditUserComponent},
    { path: 'edituser', component: EditUserComponent},
    { path: 'profile', component: ProfileComponent},
    { path: 'clinician-profile', component: ClinicianProfileComponent},
    { path: 'participant-profile/:id', component: ParticipantProfileComponent},

    // { path: 'edit-profile/:id', component: EditProfileComponent}
    { path: 'edit-profile/:id/:type', component: EditProfileComponent}

]

export const userRouting: ModuleWithProviders<any> = RouterModule.forChild(routes);
