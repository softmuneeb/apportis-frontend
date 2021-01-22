import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { ScheduleComponent } from './schedule.component';
import { AuthGuard } from '../common';

const routes: Routes = [
    {
        path: '',
        component: ScheduleComponent
    }
]

export const scheduleRouting: ModuleWithProviders<any> = RouterModule.forChild(routes);