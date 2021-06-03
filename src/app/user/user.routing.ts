import { Routes } from '@angular/router';
import { ProfileComponent } from './profile';
import { UserListComponent } from './user-list/user-list.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { ClinicianProfileComponent } from './profile/clinician-profile/clinician-profile.component';
import { ParticipantProfileComponent } from './profile/participant-profile/participant-profile.component';
import { EditProfileComponent } from './profile/edit-profile/edit-profile.component';
import { AdminRoleGuard } from '../common/guard/admin-role.guard';

export const userRoutes: Routes = [
    { path: '', component: UserListComponent, canActivate: [AdminRoleGuard] },
    { path: 'edituser/:user-id', component: EditUserComponent },
    { path: 'edituser', component: EditUserComponent },
    { path: 'profile', component: ProfileComponent },
    { path: 'clinician-profile', component: ClinicianProfileComponent },
    { path: 'participant-profile/:id', component: ParticipantProfileComponent },
    { path: 'edit-profile/:id/:type', component: EditProfileComponent }

];
