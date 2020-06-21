import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { AuthGuard } from '../common';
import { ProfileComponent } from './profile';
import { UserListComponent } from './user-list/user-list.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { ClinicianProfileComponent } from './profile/clinician-profile/clinician-profile.component';

const routes: Routes = [
    { path: '', component: UserListComponent},
    { path: 'edituser', component: EditUserComponent},
    { path: 'profile', component: ProfileComponent},
    { path: 'clinician-profile', component: ClinicianProfileComponent}
]

export const userRouting: ModuleWithProviders = RouterModule.forChild(routes);
