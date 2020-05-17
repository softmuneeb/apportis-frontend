import { Component, OnInit } from '@angular/core';
import { Routes, RouterModule, Router } from '@angular/router';
import { AdminService } from 'src/app/user/admin.service';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { UserService } from 'src/app/user/user.service';
import { OrgService } from 'src/app/organization/org.service';
import { Constants } from 'src/app/app.constants';
import { CheckinService } from '../checkin.service';
import { checkininfo } from '../checkin-info';
import { NotifierService } from 'angular-notifier';


@Component({
  selector: 'app-patient-checkin',
  templateUrl: './patient-checkin.component.html',
  styleUrls: ['./patient-checkin.component.css']
})
export class PatientCheckinComponent implements OnInit {
  clinicList: any = [];
  clinicianlist: any;
  clinicianid: number;
  clinicId: number;
  is_clinician_level_waiting_room: boolean = false;
  patientCheckinData =new  checkininfo();
  appUserdata: any = [];
  orgDetails: any;
  usercheckininfo: any[];
  constructor(private router: Router,
    private adminService: AdminService,
    private appointmentService: AppointmentService,
    private userService: UserService,
    private orgService: OrgService,
    private checkinService: CheckinService,
    private notifier : NotifierService) { }

  ngOnInit() {
    this.getClinicList();
    this.getUserdetails();
    this.getOrganisationDetails();

  }
  getUserdetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        this.appUserdata = info;
        this.checkInInfo();
      }
      // console.log("sdsd", this.appUserdata.apportisUserId)
    });
  }

  checkInInfo() {
    const patientId = this.appUserdata.apportisUserId;
    this.checkinService.getCheckInInfo(patientId).subscribe((info: any) => {
      this.usercheckininfo = info;
    });

  }

  getOrganisationDetails() {

    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        this.orgDetails = data;
        if (data.waitingRoomlevel == Constants.ClinicianWaitingRoomLevel) {
          this.is_clinician_level_waiting_room = true;
        }
      });
  }


  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
      });
  }
  getClinicianList(event: any) {
    const clinicid = event.itemData.clinicId;


    this.checkinService.getClinicianList(clinicid).subscribe((data: any) => {

      this.clinicianlist = data;
    });
  }


  checkIn() {
   
    this.patientCheckinData.patientId = this.appUserdata.apportisUserId;
    this.patientCheckinData.waitingRoomType = this.orgDetails.waitingRoomlevel

    this.checkinService.getwaitingroomlimit(this.patientCheckinData).subscribe((data: any) => {
      if (data) {
        if(data.limit < 10){
          this.checkinService.addWaitingRoomCheckin(this.patientCheckinData).subscribe((data: any) => {
            if (data) {
              this.notifier.getConfig().behaviour.autoHide = 5000;
              this.notifier.notify('success', 'Your checkin has been saved!')
            }
          });
        }
        else {
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('success', 'Your checkin has been saved!')
        }
      }
     

    });
  }
}