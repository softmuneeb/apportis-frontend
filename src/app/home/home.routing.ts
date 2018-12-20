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
            { path: '', redirectTo: 'dashboards', pathMatch: 'full' },
            { path: '', loadChildren: '../dashboard/dashboard.module#DashboardModule', canActivate: [AuthGuard] },
            { path: 'user', loadChildren: '../user/user.module#UserModule' },
            { path: 'schedule', loadChildren: '../schedule/schedule.module#ScheduleModule' }
        ]
    }
];
export const homeRouting: ModuleWithProviders = RouterModule.forChild(routes);

