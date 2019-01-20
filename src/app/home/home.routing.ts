import { Routes, RouterModule } from '@angular/router';

import { HomeComponent } from './home.component';
import { ModuleWithProviders } from '@angular/core';
import { AuthGuard } from '../common';

export const routes: Routes = [
    {
        path: 'app',
        component: HomeComponent,
       // canActivate: [AuthGuard],
        children: [
            { path: '', redirectTo: '/app/dashboard', pathMatch: 'full' },
            { path: '', loadChildren: '../dashboard/dashboard.module#DashboardModule', canActivate: [AuthGuard] },
            { path: 'announcement', loadChildren: '../announcement/announcement.module#AnnouncementModule'},
            { path: 'appointment', loadChildren: '../appointment/appointment.module#AppointmentModule'},
            { path: 'clinics', loadChildren: '../clinic/clinic.module#ClinicModule'},
            { path: 'user', loadChildren: '../user/user.module#UserModule' },
            { path: 'availability', loadChildren: '../schedule/schedule.module#ScheduleModule' },
            { path: 'room', loadChildren: '../room/room.module#RoomModule' },
            { path: 'patient', loadChildren: '../patient/patient.module#PatientModule' },
            { path: 'organization', loadChildren: '../clinic-organization/organization.module#OrganizationModule' },
            { path: 'appointmenttype', loadChildren: '../org-appointment/org-appointment.module#OrgAppointmentModule' },
            { path: 'video', loadChildren: '../video/v∂∂∂ideo.module#VideoModule' },
        ]
    }
];
export const homeRouting: ModuleWithProviders = RouterModule.forChild(routes);

