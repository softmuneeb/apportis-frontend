import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportComponent } from './report/report.component';
import { reportRoutes } from './report-routing.module';
import { ApportisCommonModule } from '../common';
import { FormsModule } from '@angular/forms';
import { ChartsModule } from 'ng2-charts';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { CaseManagerReportComponent } from './case-manager-report/case-manager-report.component';
import { CaseReportComponent } from './case-report/case-report.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { VisitsReportComponent } from './visits-report/visits-report.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(reportRoutes),
    FormsModule,
    ApportisCommonModule,
    ChartsModule,
    NgxPaginationModule,
    BsDatepickerModule.forRoot(),
  ],
  declarations: [ReportComponent, CaseManagerReportComponent, CaseReportComponent, VisitsReportComponent]
})
export class ReportModule { }
