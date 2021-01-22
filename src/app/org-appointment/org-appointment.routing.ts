import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { OrgAppointmentListComponent } from './org-appointment-list/org-appointment-list.component';
import { OrgAppointmentComponent } from './org-appointment/org-appointment.component';

const routes: Routes = [
    { path: 'list', component: OrgAppointmentListComponent },
    { path: '', component: OrgAppointmentComponent },
     { path: 'info/:apptId', component: OrgAppointmentComponent }
]

export const OrgAppointmentRouting: ModuleWithProviders<any> = RouterModule.forChild(routes);
 