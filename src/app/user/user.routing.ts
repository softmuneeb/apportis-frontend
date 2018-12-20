import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { AuthGuard } from '../common';
import { ProfileComponent } from './profile';

const routes: Routes = [
    {
        path: 'profile',
        canActivate: [AuthGuard],
        component: ProfileComponent
    }
]

export const userRouting: ModuleWithProviders = RouterModule.forChild(routes);
