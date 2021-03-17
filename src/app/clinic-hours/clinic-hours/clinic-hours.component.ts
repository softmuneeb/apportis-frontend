import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Constants } from 'src/app/app.constants';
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
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private titleService: Title) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("ClinicsAvailability") + " | "+this.translateOrgSpecific.transform("PageTitle"));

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
