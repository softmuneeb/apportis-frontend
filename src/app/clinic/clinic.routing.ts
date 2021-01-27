import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { EditClinicComponent } from './edit-clinic/edit-clinic.component';
import { ClinicListComponent } from './cliniclist/cliniclist.component';

export const clinicRoutes: Routes = [
    { path: '', component: ClinicListComponent},
    { path: 'editclinic', component: EditClinicComponent},
    { path: 'editclinic/:clinic-id', component: EditClinicComponent}
]


