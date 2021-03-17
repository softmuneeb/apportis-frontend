import { Component, OnInit } from '@angular/core';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { AdminService } from 'src/app/user/admin.service';
import { ReportService } from '../report.service';
import { ReportparameterDto } from '../reportparameterDto';
import { ChartOptions, ChartType, ChartDataSets } from 'chart.js';
import { Label } from 'ng2-charts';
import { ReportTypeConstants } from './reportTypeConstants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Title } from '@angular/platform-browser';
import { Constants } from 'src/app/app.constants';

@Component({
  selector: 'app-report',
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.css']
})
export class ReportComponent implements OnInit {

  public barChartOptions: ChartOptions = {
    responsive: true,
    legend: {
      display: true
    },
    scales: {
      yAxes: [{ id: 'y-axis-1', type: 'linear', position: 'left', ticks: { min: 0 } }]
    }
  };
  public barChartLabels: Label[] = [];
  public barChartType: ChartType = 'bar';
  public barChartLegend = true;
  public barChartPlugins = [];
  public barChartData: ChartDataSets[] = [];
  startDate: Date = new Date();
  endDate: Date = new Date();
  clinicId: number = null;
  clinicIds: number[];
  clinicList: ClinicInfo[];
  reportType: string;
  reportTypeList: any[] = [];
  reportData: any;
  data: ReportparameterDto;
  apptTypeReport: string;
  reporttypes: ReportTypeConstants;

  constructor(private adminService: AdminService,
    private reportService: ReportService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private titleService: Title,
  ) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.orgSpecificPipe.transform("Reports") + " | "+this.orgSpecificPipe.transform("PageTitle"));
    this.endDate.setDate(this.endDate.getDate() + 1);
    this.reporttypes = new ReportTypeConstants();
    this.apptTypeReport = this.reporttypes.type_appointmenttype;
    this.getClinicList();
    this.getReportTypeList();
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
      }
    )
  }

  getReportTypeList() {
    this.reportService.getReportTypeList().subscribe(
      (data: any) => {
        data.forEach(element => {
          element = this.orgSpecificPipe.transform(element);
          this.reportTypeList.push(element);
        });
      })
  }

  getAppointmentReport(data) {
    this.reportService.getAppoinmentDetailReport(data).subscribe(
      (data: any) => {
        this.reportData = data;
        if (this.reportData.chartLabels.length > 2) {
          for (let i = 0; i < this.reportData.chartLabels.length; i++) {
            if (this.reportData.chartLabels[i].length > 25) {
              this.reportData.chartLabels[i] = this.reportData.chartLabels[i].substring(0, 25) + ".....";
            }
          }
        }
        this.barChartData = this.reportData.data;
        this.barChartLabels = this.reportData.chartLabels;
      })
  }

  getAppointmentTypeReport(data) {
    this.reportService.getAppoinmentTypeReport(data).subscribe(
      (data: any) => {
        this.reportData = data;
        this.barChartData = this.reportData.data;
        this.barChartLabels = this.reportData.chartLabels;
      })
  }

  getClientReport(data) {
    this.reportService.getClientReport(data).subscribe(
      (data: any) => {
        this.reportData = data;
        if (this.reportData.chartLabels.length > 2) {
          for (let i = 0; i < this.reportData.chartLabels.length; i++) {
            if (this.reportData.chartLabels[i].length > 25) {
              this.reportData.chartLabels[i] = this.reportData.chartLabels[i].substring(0, 25) + ".....";
            }
          }
        }
        this.barChartData = this.reportData.data;
        this.barChartLabels = this.reportData.chartLabels;
      })
  }

  onSubmit() {
    this.data = new ReportparameterDto();
    this.data.fromdate = this.startDate;
    this.data.toDate = this.endDate;
    this.data.clinicIds = this.clinicIds;
    if (this.reportType == this.reporttypes.type_appointment) {
      this.getAppointmentReport(this.data);
    }
    else if (this.reportType == this.reporttypes.type_appointmenttype) {
      this.data.clinicId = this.clinicId;
      this.getAppointmentTypeReport(this.data)
    }
    else if (this.reportType == this.reporttypes.type_client || this.reportType == this.reporttypes.type_participant || this.reportType == this.reporttypes.type_students) {
      this.getClientReport(this.data);
    }
  }

  onTextChange() {
    this.clinicIds = null;
    this.clinicId = null;
    this.reportData = null;
  }
}
