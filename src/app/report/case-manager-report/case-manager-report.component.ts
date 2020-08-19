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
  isAgeFilter: boolean = false;
  isCountyFilter: boolean = false;
  isBothFilter: boolean = true;
  reportList: any[] =[];
  fromDate: any = new Date();
  toDate: any = new Date();
  reportType: number = 3;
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
   // console.log(new Date(this.toDate.setDate(this.toDate.getDate() - 1)),'this.fromDate.setMonth(this.fromDate.getDate() - 1);')
    for (let i = 1; i < 100; i++) {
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

  getPregnentOptions(){
    this.reportService.getPregnentOptions().subscribe(
      (data: any) => {
        this.pregnentOptList = data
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

  onTextChange(event){
    this.countyIds = null;
    this.ages = null;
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
      pregnentOptionId : this.pregnentOptionId,
      casetypeIds : this.casetype,
      categoryIds : this.category,
      assistanceIds : this.assistance
    }
    this.reportService.getReportList(reportParams).subscribe(
      (data: any) => {
        this.totalCount = 0;
        this.reportList = data;
        this.reportList.forEach(ele => {
          this.totalCount += ele.count;
        })
      }
    )
  }


  exportXL(): void {
    let obj: any = {};
    var newlist: any[] = [];
    if (this.reportList) {
      for (let i = 0; i < this.reportList.length; i++) {
        obj = {
          'County Name': this.reportList[i].countyName,
          'Age': this.reportList[i].age,
          'Count': this.reportList[i].count
        }
        newlist.push(obj);
      }
      this.exportService.exportAsExcelFile(newlist, 'Report');
    }
  }

}
