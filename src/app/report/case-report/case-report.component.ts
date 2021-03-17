import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { ExportService } from 'src/app/export.service';
import { ReportService } from '../report.service';
declare var $: any;

@Component({
  selector: 'app-case-report',
  templateUrl: './case-report.component.html',
  styleUrls: ['./case-report.component.css']
})
export class CaseReportComponent implements OnInit {

  fromDate: any = new Date();
  toDate: any = new Date();
  currentDate: Date = new Date();
  countyList: any[] = [];
  countyIds: any;
  ageList: any[] = [];
  ages: any;
  pregnentOptionId: number;
  pregnentOptList: any[] = [];
  caseTypeList: any[] = [];
  casetype: any;
  categorylist: any[] = [];
  assistanceList: any[] = [];
  category: any;
  assistance: any;
  reportList: any[] = [];
  reportDisplayList: any[] = [];
  caseStatusId: number;
  caseStatusList: any[] = [];
  public currentpage:any;

  constructor(private appointmentService: AppointmentService
    , private reportService: ReportService
    , private exportService: ExportService
    , public datepipe: DatePipe
    , private orgSpecificPipe: TranslateOrgSpecificPipe
    , private notifier: NotifierService
    , private titleService: Title) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle("Cases" + " | "+this.orgSpecificPipe.transform("PageTitle"));
    this.expandCollapse();
    this.fromDate = new Date(this.fromDate.setDate(this.fromDate.getDate() - 1));
    for (let i = 14; i < 25; i++) {
      this.ageList.push(i);
    }
    this.getCaseCountyList();
    this.getPregnentOptions();
    this.getCaseList();
    this.getCaseStatusList();
    this.getReportList();
  }

  expandCollapse() {
    $(document).ready(function () {
      // Toggle plus minus icon on show hide of collapse element
      $(".collapse").on('show.bs.collapse', function () {
        $(this).prev(".card-header").find(".fa").removeClass("fa-plus").addClass("fa-minus");
      }).on('hide.bs.collapse', function () {
        $(this).prev(".card-header").find(".fa").removeClass("fa-minus").addClass("fa-plus");
      });
      // Add minus icon for collapse element which is open by default
      $(".collapse.show").each(function () {
        $(this).prev(".card-header").find(".fa").addClass("fa-minus").removeClass("fa-plus");
      });

      //default

      $('#leftslide').click(function () {
        $("#navInfo").css("width", "25%");
        $("#navInfo").css("height", "99%");
        $("#videoInfo").css("width", "75%");
        $('#leftslide').hide();
        $("#rowbody").css("display", "block")
        $("#rowheader").css("display", "block")
      });
      $('#rightslide').click(function () {
        $("#navInfo").css("width", "0%");
        $("#videoInfo").css("width", "100%");
        $('#leftslide').show();
        $("#rowheader").css("display", "none")
        $("#rowbody").css("display", "none")
      });

    });
  }

  getCaseCountyList() {
    this.appointmentService.getCaseCountyList().subscribe(
      (data: any) => {
        this.countyList = data;
      }
    )
  }

  getPregnentOptions() {
    this.reportService.getPregnentOptions().subscribe(
      (data: any) => {
        this.pregnentOptList = data;
        this.pregnentOptList.unshift({ codeId: 0, value: 'All' });
      })
  }

  getCaseList() {
    this.appointmentService.getissueCategoryList().subscribe(
      (data: any) => {
        this.caseTypeList = data;
        this.caseTypeList.sort((a, b) => a.issueCategoryName.localeCompare(b.issueCategoryName));
      }
    )
  }

  onChange(event) {
    this.categorylist = [];
    this.assistanceList = [];
    this.category = null;
    this.assistance = null;
    if (event.value && event.value.length > 0) {
      this.reportService.getcategoryList(event.value).subscribe(
        (data: any) => {
          this.categorylist = data;
        }
      )
    }
  }

  onCategoryChange(event) {
    this.assistanceList = [];
    this.assistance = null;
    if (event.value && event.value.length > 0) {
      this.reportService.getAssistanceList(event.value).subscribe(
        (data: any) => {
          this.assistanceList = data;
        })
    }
  }

  getCaseStatusList(){
    this.reportService.getCaseStatusList().subscribe(
      (data: any) => {
        this.caseStatusList = data;
        this.caseStatusList.unshift({ codeId: 0, value: 'All' });

      })
  }

  getReportList() {
    if (this.fromDate == null) {
      this.notifier.notify('error', this.orgSpecificPipe.transform("EnterFromDate"));
    }
    else if (this.toDate == null) {
      this.notifier.notify('error', this.orgSpecificPipe.transform("EnterToDate"));
    }
    else if (this.fromDate > this.toDate) {
      this.notifier.notify('error', this.orgSpecificPipe.transform("ToDateMustBeGreater"));
    }
    else {     
      const reportParams = {
        fromDate: this.datepipe.transform(this.fromDate, 'yyyy-MM-dd'),
        toDate: this.datepipe.transform(this.toDate, 'yyyy-MM-dd'),
        countyIds: this.countyIds ? this.countyIds : null,
        ages: this.ages ? this.ages : null,
        pregnentOptionId: this.pregnentOptionId,
        caseStatusId: this.caseStatusId,
        casetypeIds: this.casetype,
        categoryIds: this.category,
        assistanceIds: this.assistance,
      }
      this.reportService.getCaseReportList(reportParams).subscribe(
        (data: any) => {
          if (data) {
            this.reportList = data;           
          }
        }
      )
    }
  }

  exportXL(): void {
    let obj: any = {};
    var newlist: any[] = [];
    if (this.reportList) {
      for (let i = 0; i < this.reportList.length; i++) {
        obj = {
          'Participant Name' : this.reportList[i].participantname,
          'Age' : this.reportList[i].age,
          'Case Type': this.reportList[i].caseType,
          'Date Open': this.reportList[i].openDate,
          'Date Closed': this.reportList[i].closedDate,
          'Status':this.reportList[i].status,
          'Aging': this.reportList[i].ageing ? this.reportList[i].ageing : 0
        }
        newlist.push(obj);
      }
      this.exportService.exportAsExcelFile(newlist, 'Report');
    }
  }

}
