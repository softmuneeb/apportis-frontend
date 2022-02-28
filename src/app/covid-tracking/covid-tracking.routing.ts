import { Routes } from '@angular/router';
import { SystemAdminGuard } from '../common/guard/system-admin.guard';
import { CovidTrackingDetailsListComponent } from './covid-tracking-details-list/covid-tracking-details-list.component';

export const covidTrackingRoutes: Routes = [
    { path: 'info', component: CovidTrackingDetailsListComponent },
];


