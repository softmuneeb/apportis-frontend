import { Component, OnInit } from '@angular/core';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { ReportService } from '../report.service';
import { Constants } from 'src/app/app.constants';
import { DatePipe } from '@angular/common';
import { ExportService } from 'src/app/export.service';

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
  //isBothFilter: boolean = true;
  reportList: any[] = [];
  reportDisplayList: any[] = [];
  fromDate: any = new Date();
  toDate: any = new Date();
  reportType: string = Constants.ByBoth;
  countyIds: any;
  ages: any;
  pregnentOptionId: number;
  casetype: any;
  category: any;
  assistance: any;
  totalCount: number = 0;


  constructor(private appointmentService: AppointmentService
    , private reportService: ReportService
    , private exportService: ExportService
    , public datepipe: DatePipe) { }

  ngOnInit() {
    this.fromDate = new Date(this.fromDate.setDate(this.fromDate.getDate() - 1));
    for (let i = 14; i < 25; i++) {
      this.ageList.push(i);
    }
    this.getCaseCountyList();
    this.getCaseList();
    this.getReportList();
    this.getPregnentOptions();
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
        this.pregnentOptList.push({codeId: 0, value:'All'});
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

  onTextChange(event) {
    this.countyIds = null;
    this.ages = null;
    this.reportDisplayList = [];
    this.totalCount = 0;
    if (event == Constants.ByAge) {
      this.isAgeFilter = true;
      this.isCountyFilter = false;

    }
    else if (event == Constants.ByCounty) {
      this.isAgeFilter = false;
      this.isCountyFilter = true;
    }
    else {
      this.isAgeFilter = true;
      this.isCountyFilter = true;
    }
    this.getReportList();
  }

  getReportList() {
    const reportParams = {
      fromDate: this.datepipe.transform(this.fromDate, 'yyyy-MM-dd'),
      toDate: this.datepipe.transform(this.toDate, 'yyyy-MM-dd'),
      countyIds: this.countyIds,
      ages: this.ages,
      pregnentOptionId: this.pregnentOptionId,
      casetypeIds: this.casetype,
      categoryIds: this.category,
      assistanceIds: this.assistance
    }
    this.reportService.getReportList(reportParams).subscribe(
      (data: any) => {
        if (data) {
          this.totalCount = 0;
          this.reportList = data;
          this.reportDisplayList = data;
          this.reportDisplayList.forEach(ele => {
            this.totalCount += ele.count;
          })
          this.getFilteredList(data, this.reportType);
        }
      }
    )
  }


  exportXL(): void {
    let obj: any = {};
    var newlist: any[] = [];
    if (this.reportDisplayList) {
      for (let i = 0; i < this.reportDisplayList.length; i++) {
        if (this.reportType == Constants.ByCounty) {
          obj = {
            'County': this.reportDisplayList[i].countyName,
            'No. of people': this.reportDisplayList[i].count
          }
        }
        else if (this.reportType == Constants.ByAge) {
          obj = {
            'Age': this.reportDisplayList[i].age,
            'No. of people': this.reportDisplayList[i].count
          }
        }
        else {
          obj = {
            'County': this.reportDisplayList[i].countyName,
            'Age': this.reportDisplayList[i].age,
            'No. of people': this.reportDisplayList[i].count
          }
        }
        newlist.push(obj);
      }
      this.exportService.exportAsExcelFile(newlist, 'Report');
    }
  }


  getFilteredList(list, reportType) {
    var prev = null;
    var filter: any[] = [];
    var newArray: any[] = list;
    let index = 0;
    if (reportType == Constants.ByCounty) {
      for (let i = 0; i < newArray.length; i++) {
        if (newArray[i].countyName == prev) {
          filter[index].count += newArray[i].count;
        }
        else {
          filter.push(newArray[i]);
          index = i;
        }
        prev = newArray[i].countyName;
      }
      this.reportDisplayList = filter;
    }

    else if (reportType == Constants.ByAge) {
      list.sort((a, b) => {
        return <any>b.age - <any>a.age;
      });
      for (let i = 0; i < newArray.length; i++) {
        if (newArray[i].age == prev) {
          filter[index].count += newArray[i].count;
        }
        else {
          filter.push(newArray[i]);
          index = i;
        }
        prev = newArray[i].age;
      }
      this.reportDisplayList = filter;
    }

  }






}
