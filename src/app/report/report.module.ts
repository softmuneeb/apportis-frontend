import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportComponent } from './report/report.component';
import { reportRouting } from './report-routing.module';

@NgModule({
  imports: [
    CommonModule,
    reportRouting
  ],
  declarations: [ReportComponent]
})
export class ReportModule { }
