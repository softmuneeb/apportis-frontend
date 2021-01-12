import { Component, OnInit } from '@angular/core';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { AdminService } from 'src/app/user/admin.service';

@Component({
  selector: 'app-clinic-hours',
  templateUrl: './clinic-hours.component.html',
  styleUrls: ['./clinic-hours.component.css']
})
export class ClinicHoursComponent implements OnInit {

  clinic: number = 0;
  clinicList: any = [];

  constructor(private adminService: AdminService
    , private orgSpecificPipe: TranslateOrgSpecificPipe) { }

  ngOnInit() {
    this.getClinicList();
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
        if(this.clinicList.length > 0){
          this.clinic = this.clinicList[0].clinicId;
        }      
      }
    )
  }

}
