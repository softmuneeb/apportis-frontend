import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { ExportService } from 'src/app/export.service';
import { ReportService } from '../report.service';

@Component({
  selector: 'app-visits-report',
  templateUrl: './visits-report.component.html',
  styleUrls: ['./visits-report.component.css']
})
export class VisitsReportComponent implements OnInit {

  startDate: Date = new Date();
  endDate: Date = new Date();
  reportList: any[] = [];
  reportSummaryList: any[] = [];

  constructor(private reportService: ReportService
    , private exportService: ExportService
    , public datepipe: DatePipe
    , private titleService: Title
    , private translateOrgSpecificPipe: TranslateOrgSpecificPipe) { }

  ngOnInit(): void {
    this.startDate.setFullYear(this.startDate.getFullYear() - 1);
    this.startDate.setMonth(0);
    this.startDate.setDate(1);
    // set title
    this.titleService.setTitle("Visits" + " | " + this.translateOrgSpecificPipe.transform("PageTitle"));
    this.getVisitReportList();
  }

  getVisitReportList() {
    const reportParams = {
      fromDate: this.datepipe.transform(this.startDate, 'yyyy-MM-dd'),
      toDate: this.datepipe.transform(this.endDate, 'yyyy-MM-dd'),
    };
    this.reportService.getVisitReportList(reportParams).subscribe(
      (data: any) => {
        if (data) {
          this.reportList = data.visitDetails;
          this.reportSummaryList = data.visitSummary;
        }
      }
    )
  }

  exportXL(): void {
    let obj: any = {};
    let obj_summary: any = {};
    var newlist: any[] = [];
    var exportlist: any[] = [];
    var summaryList: any[] = [];
    if (this.reportList) {
      for (let i = 0; i < this.reportList.length; i++) {
        obj = {
          'VISIT DATE': this.datepipe.transform(this.reportList[i].visitDate, 'MM/dd/yyyy'),
          'NAME': this.reportList[i].name,
          'DOB': this.datepipe.transform(this.reportList[i].dob, 'MM/dd/yyyy'),
          'AGE': this.reportList[i].age,
          'PREGNANT': this.reportList[i].pregnant,
          'BEHAVIORAL HEALTH PROVIDERS': this.reportList[i].bhp,
          'PRENATAL': this.reportList[i].prenatal,
          'DOMESTIC VIOLENCE SHELTER': this.reportList[i].dvs,
          'HOMELESS SHELTER': this.reportList[i].hs,
          'LOCAL HD': this.reportList[i].localHD,
          'EDUC. CENTER / JFS': this.reportList[i].eduCenterJFS,
          'SUD': this.reportList[i].sud
        };
        newlist.push(obj);
      }
      let obj_summary_heading = [{}, {},
      {
        'VISIT DATE': 'Visits',
        'NAME': '',
        'DOB': '',
        'AGE': 'Avg. Age',
        'PREGNANT': 'Pregnant',
        'BEHAVIORAL HEALTH PROVIDERS': 'BH',
        'PRENATAL': 'Prenatal',
        'DOMESTIC VIOLENCE SHELTER': 'Domestic Vio',
        'HOMELESS SHELTER': 'Homeless',
        'LOCAL HD': 'Local HD',
        'EDUC. CENTER / JFS': 'Edu. / JFS',
        'SUD': 'SUD'
      }];
      exportlist = newlist.concat(obj_summary_heading);
      for (let i = 0; i < this.reportSummaryList.length; i++) {
        obj_summary = {
          'VISIT DATE': this.reportSummaryList[i].visitDate_count,
          'NAME': '',
          'DOB': '',
          'AGE': this.reportSummaryList[i].average_Age,
          'PREGNANT': this.reportSummaryList[i].pregnant_count,
          'BEHAVIORAL HEALTH PROVIDERS': this.reportSummaryList[i].bhP_count,
          'PRENATAL': this.reportSummaryList[i].prenatal_count,
          'DOMESTIC VIOLENCE SHELTER': this.reportSummaryList[i].dvS_count,
          'HOMELESS SHELTER': this.reportSummaryList[i].hS_count,
          'LOCAL HD': this.reportSummaryList[i].localHD_count,
          'EDUC. CENTER / JFS': this.reportSummaryList[i].eduCenterJFS_count,
          'SUD': this.reportSummaryList[i].suD_count
        };
        summaryList.push(obj_summary);
      }
      exportlist = newlist.concat(obj_summary_heading, obj_summary);
      this.exportService.exportAsExcelFile(exportlist, 'Report');
    }
  }


  onSubmit() {
    this.getVisitReportList();
  }


}
