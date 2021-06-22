import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { EmergencyComponent } from './emergency';
import { WaitingComponent } from './waiting';

export const roomRoutes: Routes = [
    { path: 'emergency', component: EmergencyComponent },
    { path: 'waiting', component: WaitingComponent }
];

