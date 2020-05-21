import { Component, OnInit } from '@angular/core';
import { NgbDate } from '@ng-bootstrap/ng-bootstrap';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { AdminService } from 'src/app/user/admin.service';
import { ReportService } from '../report.service';
import { ReportparameterDto } from '../reportparameterDto';
import { ChartOptions, ChartType, ChartDataSets } from 'chart.js';
import { Label } from 'ng2-charts';
import { ReportTypeConstants } from './reportTypeConstants';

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
      yAxes: [{id: 'y-axis-1', type: 'linear', position: 'left', ticks: {min: 0 }}]
    }
  };
  public barChartLabels: Label[] = [];
  public barChartType: ChartType = 'bar';
  public barChartLegend = true;
  public barChartPlugins = [];

  public barChartData: ChartDataSets[] = [];

  startDate: NgbDate | null;
  endDate: NgbDate | null;
  clinicId: number = null;
  clinicIds: number[];
  clinicList: ClinicInfo[];
  reportType: string;
  reportTypeList: any[] = [];
  reportData: any;
  data: ReportparameterDto;
  apptTypeReport:string;
  reporttypes:ReportTypeConstants;
  constructor(private adminService: AdminService,
    private reportService: ReportService) { }

  ngOnInit() {

    this.reporttypes=new ReportTypeConstants();
    this.apptTypeReport=this.reporttypes.type_appointmenttype;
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
        this.reportTypeList = data;
      })
  }

  getAppointmentReport(data) {
    this.reportService.getAppoinmentDetailReport(data).subscribe(
      (data: any) => {
        this.reportData = data;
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
        this.barChartData = this.reportData.data;
        this.barChartLabels = this.reportData.chartLabels;
      })
  }
  onSubmit() {
    debugger
    this.data = new ReportparameterDto();
    var startDate;
    var endDate;
    startDate = this.startDate.year + '-' + this.startDate.month + '-' + this.startDate.day;
    endDate = this.endDate.year + '-' + this.endDate.month + '-' + this.endDate.day;
    this.data.fromdate = startDate;
    this.data.toDate = endDate;
    this.data.clinicIds = this.clinicIds;
    //console.log("rt",this.reportTypeId)
    if (this.reportType == this.reporttypes.type_appointment) {

      this.getAppointmentReport(this.data);
    }
    else if (this.reportType == this.reporttypes.type_appointmenttype) {
      this.data.clinicId = this.clinicId;
      this.getAppointmentTypeReport(this.data)
    }
    else if (this.reportType == this.reporttypes.type_client) {
      this.getClientReport(this.data);
    }
  }

  onTextChange(){
    this.clinicIds=null;
    this.clinicId=null;
    this.reportData=null;
  }
}
