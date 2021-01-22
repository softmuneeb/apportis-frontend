import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { EmailConfigComponent } from './email-config.component';

const routes: Routes = [
    { path: 'list', component: EmailConfigComponent },
]

export const emailConfigRouting: ModuleWithProviders<any> = RouterModule.forChild(routes);
