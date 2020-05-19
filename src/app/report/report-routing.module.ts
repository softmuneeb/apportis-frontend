import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { ReportComponent } from './report/report.component';

const routes: Routes = [
  { path: 'list', component: ReportComponent },
];


export const reportRouting: ModuleWithProviders = RouterModule.forChild(routes);

