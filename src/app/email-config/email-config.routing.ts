import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { EmailConfigComponent } from './email-config.component';

export const emailConfigRoutes: Routes = [
    { path: 'list', component: EmailConfigComponent },
]

