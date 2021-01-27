import { Routes, RouterModule, } from '@angular/router';
import { OrgAppointmentListComponent } from './org-appointment-list/org-appointment-list.component';
import { OrgAppointmentComponent } from './org-appointment/org-appointment.component';

export const orgAppointmentRoutes: Routes = [
    { path: 'list', component: OrgAppointmentListComponent },
    { path: '', component: OrgAppointmentComponent },
     { path: 'info/:apptId', component: OrgAppointmentComponent }
]

 