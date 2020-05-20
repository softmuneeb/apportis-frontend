import { Component, OnInit } from '@angular/core';
import { NgbDate } from '@ng-bootstrap/ng-bootstrap';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { AdminService } from 'src/app/user/admin.service';
import { ReportService } from '../report.service';

@Component({
  selector: 'app-report',
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.css']
})
export class ReportComponent implements OnInit {

  startDate: NgbDate | null;
  endDate: NgbDate | null;
  clinicId: number = null;
  clinicList: ClinicInfo[];
  reportTypeId: number = null;
  reportTypeList: any[] = [];

  constructor(private adminService: AdminService,
    private reportService: ReportService) { }

  ngOnInit() {
    this.getClinicList();
    // this.getReportTypeList();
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

}
