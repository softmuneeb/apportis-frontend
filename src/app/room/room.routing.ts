import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { EmergencyComponent } from './emergency';
import { WaitingComponent } from './waiting';

const routes: Routes = [
    { path: 'emergency', component: EmergencyComponent },
    { path: 'waiting', component: WaitingComponent }
]

export const roomRouting: ModuleWithProviders<any> = RouterModule.forChild(routes);
