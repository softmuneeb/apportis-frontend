import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { ReportComponent } from './report/report.component';
import { CaseManagerReportComponent } from './case-manager-report/case-manager-report.component';
import { CaseReportComponent } from './case-report/case-report.component';

const routes: Routes = [
  { path: 'list', component: ReportComponent },
  { path: 'caaReport', component: CaseManagerReportComponent },
  // { path: 'caaReport', component: CaseReportComponent },
  { path: 'caaCaseReport', component: CaseReportComponent },
];


export const reportRouting: ModuleWithProviders<any> = RouterModule.forChild(routes);

