import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { ReportComponent } from './report/report.component';
import { CaseManagerReportComponent } from './case-manager-report/case-manager-report.component';

const routes: Routes = [
  { path: 'list', component: ReportComponent },
  { path: 'caaReport', component: CaseManagerReportComponent },
];


export const reportRouting: ModuleWithProviders = RouterModule.forChild(routes);

