import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { ClinicComponent } from './clinic.component';
import { NewClinicComponent } from './new-clinic/new-clinic.component';

const routes: Routes = [
    { path: '', component: ClinicComponent},
    { path: 'newclinic', component: NewClinicComponent}
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);

