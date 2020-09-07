import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { ReportService } from '../report.service';
import { Constants } from 'src/app/app.constants';
import { DatePipe } from '@angular/common';
import { ExportService } from 'src/app/export.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { NotifierService } from 'angular-notifier';
declare var $: any;

@Component({
  selector: 'app-case-manager-report',
  templateUrl: './case-manager-report.component.html',
  styleUrls: ['./case-manager-report.component.css']
})
export class CaseManagerReportComponent implements OnInit {

  reportTypeList: any[] = [{ codeId: 1, codeValue: 'By Age' },
  { codeId: 2, codeValue: 'By County' },
  { codeId: 3, codeValue: 'By Age and County' }];
  caseTypeList: any[] = [];
  ageList: any[] = [];
  countyList: any[] = [];
  pregnentOptList: any[] = []
  categorylist: any[] = [];
  assistanceList: any[] = [];
  isAgeFilter: boolean = true;
  isCountyFilter: boolean = true;
  reportList: any[] = [];
  reportDisplayList: any[] = [];
  fromDate: any = new Date();
  toDate: any = new Date();
  currentDate: Date = new Date();
  reportType: string = Constants.ByBoth;
  countyIds: any;
  ages: any;
  pregnentOptionId: number;
  casetype: any;
  category: any;
  assistance: any;
  totalCount: number = 0;
  peopleCountBy: string = Constants.ByBoth;

  layout;
  clTimeout;


  constructor(private appointmentService: AppointmentService
    , private reportService: ReportService
    , private exportService: ExportService
    , public datepipe: DatePipe
    , private orgSpecificPipe: TranslateOrgSpecificPipe
    , private notifier: NotifierService
    , private changeDetectorRef: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.fromDate = new Date(this.fromDate.setDate(this.fromDate.getDate() - 1));
    for (let i = 14; i < 25; i++) {
      this.ageList.push(i);
    }
    this.getCaseCountyList();
    this.getCaseList();
    this.getReportList();
    this.getPregnentOptions();
    this.expandCollapse();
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
        this.pregnentOptList.push({ codeId: 0, value: 'All' });
      })
  }

  getCaseList() {
    this.appointmentService.getissueCategoryList().subscribe(
      (data: any) => {
        this.caseTypeList = data;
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
      if (this.reportType == Constants.ByAge) {
        this.isAgeFilter = true;
        this.isCountyFilter = false;

      }
      else if (this.reportType == Constants.ByCounty) {
        this.isAgeFilter = false;
        this.isCountyFilter = true;
      }
      else {
        this.isAgeFilter = true;
        this.isCountyFilter = true;
      }
      this.peopleCountBy = this.reportType;
      const reportParams = {
        fromDate: this.datepipe.transform(this.fromDate, 'yyyy-MM-dd'),
        toDate: this.datepipe.transform(this.toDate, 'yyyy-MM-dd'),
        countyIds: this.isCountyFilter ? this.countyIds : null,
        ages: this.isAgeFilter ? this.ages : null,
        pregnentOptionId: this.pregnentOptionId,
        casetypeIds: this.casetype,
        categoryIds: this.category,
        assistanceIds: this.assistance,
        filterType: this.reportType
      }
      this.reportService.getReportList(reportParams).subscribe(
        (data: any) => {
          if (data) {
            this.totalCount = 0;
            this.reportList = data;
            this.reportDisplayList = data;
            data.forEach(ele => {
              this.totalCount += ele.count;
            })
          }
        }
      )
    }

  }


  exportXL(): void {
    let obj: any = {};
    var newlist: any[] = [];
    if (this.reportDisplayList) {
      for (let i = 0; i < this.reportDisplayList.length; i++) {
        if (this.peopleCountBy == Constants.ByCounty) {
          obj = {
            'County': this.reportDisplayList[i].countyName,
            'No. of people(By County)': this.reportDisplayList[i].count
          }
        }
        else if (this.peopleCountBy == Constants.ByAge) {
          obj = {
            'Age': this.reportDisplayList[i].age,
            'No. of people(By Age)': this.reportDisplayList[i].count
          }
        }
        else {
          obj = {
            'County': this.reportDisplayList[i].countyName,
            'Age': this.reportDisplayList[i].age,
            'No. of people(By Age and County)': this.reportDisplayList[i].count
          }
        }
        newlist.push(obj);
      }
      this.exportService.exportAsExcelFile(newlist, 'Report');
    }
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

  infoclick() {
    var _this = this;
    ///window.dispatchEvent(new Event('resize'));
    clearTimeout(_this.clTimeout);
    _this.clTimeout = setTimeout(function () {
      if (_this.layout != undefined) {
        _this.layout();
        _this.changeDetectorRef.detectChanges();
      }
    }, 1000);
  }

}
