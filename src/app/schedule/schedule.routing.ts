import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { ScheduleComponent } from './schedule.component';
import { AuthGuard } from '../common';

export const scheduleRoutes: Routes = [
    {
        path: '',
        component: ScheduleComponent
    }
]

