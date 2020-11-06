import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './home.component';
import { ModuleWithProviders } from '@angular/core';
import { AuthGuard } from '../common';
import { ChatComponent } from '../chat/chat.component';

export const routes: Routes = [
    {
        path: 'app',
        component: HomeComponent,
        children: [
          
            { path: '', redirectTo: '/app/dashboard', pathMatch: 'full' },
            { path: '', loadChildren: '../dashboard/dashboard.module#DashboardModule', canActivate: [AuthGuard] },
            { path: 'announcement', loadChildren: '../announcement/announcement.module#AnnouncementModule', canActivate: [AuthGuard] },
            { path: 'appointment', loadChildren: '../appointment/appointment.module#AppointmentModule', canActivate: [AuthGuard] },
            { path: 'clinics', loadChildren: '../clinic/clinic.module#ClinicModule', canActivate: [AuthGuard] },
            { path: 'user', loadChildren: '../user/user.module#UserModule', canActivate: [AuthGuard] },
            { path: 'availability', loadChildren: '../schedule/schedule.module#ScheduleModule', canActivate: [AuthGuard] },
            { path: 'room', loadChildren: '../room/room.module#RoomModule', canActivate: [AuthGuard] },
            { path: 'patient', loadChildren: '../patient/patient.module#PatientModule', canActivate: [AuthGuard] },
            { path: 'organization', loadChildren: '../organization/organization.module#OrganizationModule', canActivate: [AuthGuard] },
            { path: 'appointmenttype', loadChildren: '../org-appointment/org-appointment.module#OrgAppointmentModule', canActivate: [AuthGuard] },
            { path: 'clientvideo', loadChildren: '../video/video.module#VideoModule' },
            {path:'resources', loadChildren: '../resources/resources.module#ResourcesModule'},
            {path:'resourcescategory', loadChildren: '../resource-category-list/resource-category-list.module#ResourceCategoryListModule'},
            {path:'waitingroom', loadChildren: '../waiting-room/waiting-room.module#WaitingRoomModule'},
            {path:'checkin', loadChildren: '../checkin/checkin.module#CheckinModule'},
            {path:'report', loadChildren: '../report/report.module#ReportModule'},
            {path:'emailConfig',loadChildren:'../email-config/email-config.module#EmailConfigModule'},
            { path:'family', loadChildren: '../family/family.module#FamilyModule' },
            {path:'mylibrary',loadChildren:'../my-library/my-library.module#MyLibraryModule'},
            { path:'clinichour', loadChildren: '../clinic-hours/clinic-hours.module#ClinicHoursModule' },
            { path: 'chat', loadChildren: '../chat/chat.module#ChatModule'},

        ]
        
    }
];
export const homeRouting: ModuleWithProviders = RouterModule.forChild(routes);

