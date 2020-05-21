import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportComponent } from './report/report.component';
import { reportRouting } from './report-routing.module';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { ChartsModule } from 'ng2-charts';

@NgModule({
  imports: [
    CommonModule,
    reportRouting,
    FormsModule,
    NgbModule,
    ApportisCommonModule,
    ChartsModule
  ],
  declarations: [ReportComponent]
})
export class ReportModule { }
