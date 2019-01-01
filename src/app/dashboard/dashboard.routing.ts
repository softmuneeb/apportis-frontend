import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { DashboardComponent } from './dashboard.component';
import { NewClinicComponent } from '../new-clinic/new-clinic.component';
import { ClinicListComponent } from '../clinic-list/clinic-list.component';

const routes: Routes = [
    { path: 'dashboard', component: DashboardComponent},
    { path: 'newclinic', component: NewClinicComponent },
    {path: 'clinics', component: ClinicListComponent}
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);

