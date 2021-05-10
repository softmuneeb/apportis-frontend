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
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common';
import { NotifierService } from 'angular-notifier';
import { ExportService } from 'src/app/export.service';
declare var $: any;

@Component({
  selector: 'app-report',
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.css']
})
export class ReportComponent implements OnInit {
  public currentpage: any;
  public showDate: boolean = true;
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
  appUserdata: any;
  isSysAdmin: boolean = true;
  orgList: any[] = [];
  constructor(private adminService: AdminService,
    private reportService: ReportService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private titleService: Title, private userService: UserService,
    private notifier: NotifierService
    , private exportService: ExportService

  ) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.orgSpecificPipe.transform("Reports") + " | " + this.orgSpecificPipe.transform("PageTitle"));
    this.endDate.setDate(this.endDate.getDate() + 1);
    this.reporttypes = new ReportTypeConstants();
    this.apptTypeReport = this.reporttypes.type_appointmenttype;
    this.getuserDetails();
    this.getReportTypeList();
    // this.expandCollapse();
    this.getOrgDetails();
  }

  getOrgDetails() {

    this.reportService.getOrganizationList().subscribe(
      (data: any) => {
        this.orgList = data;
        console.log("orglist", this.orgList)
      })
  }
  getuserDetails() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.appUserdata = info;
        if (info.roles[0] == Role.SysAdmin) {
          this.isSysAdmin = true;
        }
        else {
          this.isSysAdmin = false;

          this.getClinicList();

        }


      });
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

  getWaitingRoomReport(data) {
    this.reportService.getWaitingRoomReport(data).subscribe(
      (data: any) => {
        this.reportData = data;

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

  getActiveUserReport(data) {

    this.reportService.getActiveUserReport(data).subscribe(
      (data: any) => {
        this.reportData = data;

      })


  }


  onSubmit() {
    if (this.showDate) {
      if (this.startDate == null) {
        this.notifier.notify('error', this.orgSpecificPipe.transform("EnterFromDate"));
      }
      else if (this.endDate == null) {
        this.notifier.notify('error', this.orgSpecificPipe.transform("EnterToDate"));
      }
      else if (this.startDate > this.endDate) {
        this.notifier.notify('error', this.orgSpecificPipe.transform("ToDateMustBeGreater"));
      }
      else {
        this.submitReport();
      }
    }
    else {
      this.submitReport();
    }



  }



  submitReport() {
    debugger;
    this.data = new ReportparameterDto();
    this.data.fromdate = this.startDate;
    this.data.toDate = this.endDate;
    if (!this.isSysAdmin) {
      this.data.clinicIds = this.clinicIds;
    }
    else {
      this.data.orgIds = this.clinicIds;
    }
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
    else if (this.reportType == this.reporttypes.type_WaitingRoomCases) {
      this.getWaitingRoomReport(this.data);
    }
    else if (this.reportType == this.reporttypes.type_ActiveUsers) {
      this.getActiveUserReport(this.data);
    }
    else if (this.reportType == this.reporttypes.type_NewUsers) {
      this.data.isdateCheck=true;

      this.getActiveUserReport(this.data);
    }


  }

  onTextChange(event) {
    debugger
    this.clinicIds = null;
    this.clinicId = null;
    this.reportData = null;
    if (event == this.reporttypes.type_ActiveUsers && this.isSysAdmin) {
      this.showDate = false;
    }
    else {
      this.showDate = true;;

    }
  }
  exportXL(): void {
    let obj: any = {};
    var newlist: any[] = [];
    if (this.reportData) {
      for (let i = 0; i < this.reportData.length; i++) {

        if (this.reportType == this.reporttypes.type_WaitingRoomCases) {
        obj = {

          'Organization': this.reportData[i].orgName,
          'Completed': this.reportData[i].completed ? this.reportData[i].completed : 0,
          'Call Disconnected': this.reportData[i].calDisconnected ? this.reportData[i].calDisconnected : 0,
          'Unattended': this.reportData[i].unattended ? this.reportData[i].unattended : 0,
          'Left': this.reportData[i].left ? this.reportData[i].left : 0,

        }
      }
      else if(this.reportType == this.reporttypes.type_ActiveUsers || this.reportType == this.reporttypes.type_NewUsers){
        obj = {
        'Organization': this.reportData[i].orgName,
        'Organizaation Admin': this.reportData[i].orgAdmin ? this.reportData[i].orgAdmin : 0,
        'Clinic Admin': this.reportData[i].clinicAdmin ? this.reportData[i].clinicAdmin : 0,
        'Location Admin': this.reportData[i].locationAdmin ? this.reportData[i].locationAdmin : 0,
        'Student Admin': this.reportData[i].schoolAdmin ? this.reportData[i].schoolAdmin : 0,
        'Clinician': this.reportData[i].clinician ? this.reportData[i].clinician : 0,
        'Case Manager': this.reportData[i].caseManager ? this.reportData[i].caseManager : 0,
        'Counselor': this.reportData[i].counselor ? this.reportData[i].counselor : 0,
        'Social Worker': this.reportData[i].socialWorker ? this.reportData[i].socialWorker : 0,
        'Client': this.reportData[i].client ? this.reportData[i].client : 0,
        'Participant': this.reportData[i].participant ? this.reportData[i].participant : 0,
        'Student': this.reportData[i].student ? this.reportData[i].student : 0,
        'Staff': this.reportData[i].staff ? this.reportData[i].staff : 0,
        'Family': this.reportData[i].family ? this.reportData[i].family : 0,
        }
      }
        newlist.push(obj);
      }
      this.exportService.exportAsExcelFile(newlist, 'Waiting Room Cases Report');
    }
  }

  // expandCollapse() {
  //   $(document).ready(function () {
  //     // Toggle plus minus icon on show hide of collapse element
  //     $(".collapse").on('show.bs.collapse', function () {
  //       $(this).prev(".card-header").find(".fa").removeClass("fa-plus").addClass("fa-minus");
  //     }).on('hide.bs.collapse', function () {
  //       $(this).prev(".card-header").find(".fa").removeClass("fa-minus").addClass("fa-plus");
  //     });
  //     // Add minus icon for collapse element which is open by default
  //     $(".collapse.show").each(function () {
  //       $(this).prev(".card-header").find(".fa").addClass("fa-minus").removeClass("fa-plus");
  //     });

  //     //default

  //     $('#leftslide').click(function () {
  //       $("#navInfo").css("width", "25%");
  //       $("#navInfo").css("height", "99%");
  //       $("#videoInfo").css("width", "75%");
  //       $('#leftslide').hide();
  //       $("#rowbody").css("display", "block")
  //       $("#rowheader").css("display", "block")
  //     });
  //     $('#rightslide').click(function () {
  //       $("#navInfo").css("width", "0%");
  //       $("#videoInfo").css("width", "100%");
  //       $('#leftslide').show();
  //       $("#rowheader").css("display", "none")
  //       $("#rowbody").css("display", "none")
  //     });

  //   });
  // }

}
