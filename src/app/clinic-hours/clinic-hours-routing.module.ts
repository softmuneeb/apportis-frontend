import { ModuleWithProviders, NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ClinicHoursComponent } from './clinic-hours/clinic-hours.component';

const routes: Routes = [
  { path: 'clinicHours', component: ClinicHoursComponent},
]

export const ClinicHourRouting: ModuleWithProviders<any> = RouterModule.forChild(routes);
 