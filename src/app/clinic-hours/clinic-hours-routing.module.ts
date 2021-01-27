import { ModuleWithProviders, NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ClinicHoursComponent } from './clinic-hours/clinic-hours.component';

export const clinichoursRoutes: Routes = [
  { path: 'clinicHours', component: ClinicHoursComponent},
]

 