import { Component, OnInit } from '@angular/core';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { ReportService } from '../report.service';
import { Constants } from 'src/app/app.constants';
import { DatePipe } from '@angular/common';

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
  pregnentList: any[] = [{ codeId: 1, codeValue: 'Yes' }, { codeId: 2, codeValue: 'No' }]
  categorylist: any[] = [];
  assistanceList: any[] = [];
  isAgeFilter: boolean = false;
  isCountyFilter: boolean = false;
  isBothFilter: boolean = true;
  reportList: any[] =[];
  fromDate: any;
  toDate: any;
  reportType: number;
  countyIds: any;
  ages: any;
  pregnent: string;
  casetype: any;
  category: any;
  assistance: any;


  constructor(private appointmentService: AppointmentService
    , private reportService: ReportService
    , public datepipe: DatePipe) { }

  ngOnInit() {
    for (let i = 1; i < 100; i++) {
      this.ageList.push(i);
    }
    this.getCaseCountyList();
    this.getCaseList();
  }

  getCaseCountyList() {
    this.appointmentService.getCaseCountyList().subscribe(
      (data: any) => {
        this.countyList = data;
      }
    )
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

  onTextChange(event){
    if(event.itemData.codeValue == Constants.ByAge){
      this.isAgeFilter = true;
      this.isBothFilter = false;
      this.isCountyFilter = false;
    }
    else if(event.itemData.codeValue == Constants.ByCounty){
      this.isAgeFilter = false;
      this.isBothFilter = false;
      this.isCountyFilter = true;
    }
    else{
      this.isAgeFilter = false;
      this.isBothFilter = true;
      this.isCountyFilter = false;
    }
  }

  getReportList(){
    const reportParams = {
      fromDate: this.datepipe.transform(this.fromDate, 'yyyy-MM-dd'),
      toDate: this.datepipe.transform(this.toDate, 'yyyy-MM-dd'),
      countyIds : this.countyIds,
      ages : this.ages,
      pregnent : this.pregnent,
      casetypeIds : this.casetype,
      categoryIds : this.category,
      assistanceIds : this.assistance
    }
    this.reportService.getReportList(reportParams).subscribe(
      (data: any) => {
        this.reportList = data;
      }
    )
  }

}
