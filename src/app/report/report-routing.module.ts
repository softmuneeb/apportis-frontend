import { Routes } from '@angular/router';
import { ReportComponent } from './report/report.component';
import { CaseManagerReportComponent } from './case-manager-report/case-manager-report.component';
import { CaseReportComponent } from './case-report/case-report.component';
import { VisitsReportComponent } from './visits-report/visits-report.component';
import { S2AReportComponent } from './s2a-report/s2a-report.component';

export const reportRoutes: Routes = [
  { path: 'list', component: ReportComponent },
  { path: 'caaReport', component: CaseManagerReportComponent },
  { path: 'caaCaseReport', component: CaseReportComponent },
  { path: 'visitReport', component: VisitsReportComponent },
  { path: 's2aReport', component: S2AReportComponent },
];



