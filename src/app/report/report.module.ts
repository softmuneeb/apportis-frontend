import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportComponent } from './report/report.component';
import { reportRouting } from './report-routing.module';
import { ApportisCommonModule } from '../common';
import { FormsModule } from '@angular/forms';
import { ChartsModule } from 'ng2-charts';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { CaseManagerReportComponent } from './case-manager-report/case-manager-report.component';
import { CaseReportSampleComponent } from './case-report-sample/case-report-sample.component';

@NgModule({
  imports: [
    CommonModule,
    reportRouting,
    FormsModule,
    ApportisCommonModule,
    ChartsModule,
    BsDatepickerModule.forRoot(),
  ],
  declarations: [ReportComponent, CaseManagerReportComponent, CaseReportSampleComponent]
})
export class ReportModule { }
