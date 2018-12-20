import { Routes, RouterModule, } from '@angular/router';
import { SigninComponent } from './signin/signin.component';
import { ModuleWithProviders } from '@angular/core';

const routes: Routes = [
    { path: 'signin', component: SigninComponent }
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);