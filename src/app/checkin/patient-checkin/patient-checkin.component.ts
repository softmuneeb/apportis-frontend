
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
import { ApportisHubService } from 'src/app/apportis.hub.service';


@Component({
  selector: 'app-patient-checkin',
  templateUrl: './patient-checkin.component.html',
  styleUrls: ['./patient-checkin.component.css']
})
export class PatientCheckinComponent implements OnInit {
  timeLeft: number = 60;
  interval;
  clinicList: any = [];
  clinicianlist: any;
  clinicianid: number;
  clinicId: number;
  is_clinician_level_waiting_room: boolean = false;
  patientCheckinData = new checkininfo();
  appUserdata: any = [];
  orgDetails: any;
  usercheckininfo: any[];
  is_availabel_checkininfo: boolean;
  is_error: boolean = false;
  itemTobeUpdated: any;
  deleteConfirm: boolean = false;
  ClinicianLabel:string = Constants.Clinician;
  clinicianPlaceHolder= "Select "+this.ClinicianLabel;
  constructor(private router: Router,
    private adminService: AdminService,
    private appointmentService: AppointmentService,
    private userService: UserService,
    private orgService: OrgService,
    private checkinService: CheckinService,
    private notifier: NotifierService,
    private apportisHubservice: ApportisHubService,
    ) { }

  ngOnInit() {
    this.getOrganisationDetails();
    this.getClinicList();
    let connected = this.apportisHubservice.connected.subscribe((status) => {
      if (status && this.apportisHubservice.connection) {
        if (this.apportisHubservice.connection) {

          this.apportisHubservice.connection.on('patientnotify', (objAppt: any) => {
            if (objAppt) {
              this.checkInInfo();

            }
          });
        }
        if (connected)
          connected.unsubscribe();
      }
    });


    this.getOrgisCAAorNot();
  }

  public getOrgisCAAorNot() {

    if (this.userService.CurrentUser) {

      if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
        this.ClinicianLabel=Constants.CaseManager;
        this.clinicianPlaceHolder= "Select "+this.ClinicianLabel;

      }
    }
    else {
      let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
            this.ClinicianLabel=Constants.CaseManager;
            this.clinicianPlaceHolder= "Select "+this.ClinicianLabel;

          }
          userLoaded.unsubscribe();
        }
      })
    }
  }
  getUserdetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        this.appUserdata = info;
        this.checkInInfo();
      }
    });
  }



  getOrganisationDetails() {

    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        this.orgDetails = data;
        if (data.waitingRoomlevel == Constants.ClinicianWaitingRoomLevel) {
          this.is_clinician_level_waiting_room = true;
        }
        this.getUserdetails();
      });
  }

  checkInInfo() {
    const waitingroomlevel = this.orgDetails.waitingRoomlevel
    const patientId = this.appUserdata.apportisUserId;
   
    this.checkinService.getCheckInInfo(patientId, waitingroomlevel).subscribe((info: any) => {
      this.usercheckininfo = info;
      this.clinicianid=info.clinicianId;
      this.clinicId=info.clinicId;
    
      if (info.clinicianId != null) {
     

        this.is_availabel_checkininfo = true;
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
    if (this.orgDetails.waitingRoomlevel == Constants.ClinicianWaitingRoomLevel) {
      if ((this.patientCheckinData.clinicId != null && this.patientCheckinData.clinicId != undefined) && (this.patientCheckinData.clinicianId != null && this.patientCheckinData.clinicianId != undefined)) {
        this.saveCheckin();
      }
      else {
        this.is_error = true;
      }


    }
    else if (this.orgDetails.waitingRoomlevel == Constants.ClinicWaitingRoomLevel && (this.patientCheckinData.clinicId != null || this.patientCheckinData.clinicId != undefined)) {
      this.saveCheckin();

    }

    else {
      this.is_error = true;
    }
  }




  saveCheckin() {

    this.checkinService.getwaitingroomlimit(this.patientCheckinData).subscribe((data: any) => {
      const limit = data;
      if (limit < 10) {
        this.checkinService.addWaitingRoomCheckin(this.patientCheckinData).subscribe((data: any) => {
          const checkin = data;
          if (checkin == true) {
            this.notifier.getConfig().behaviour.autoHide = 5000;
            this.notifier.notify('success', 'Your checkin has been saved!')
            this.checkInInfo();

          }
        });
      } 
      else {
        if (this.orgDetails.waitingRoomlevel == Constants.ClinicianWaitingRoomLevel) {
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('error', 'The '+ this.ClinicianLabel+' is currently meeting with other participants, please schedule an appointment for a different date or try again later.')
          this.checkInInfo();

        }
        else if (this.orgDetails.waitingRoomlevel == Constants.ClinicWaitingRoomLevel) {
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('error', 'The '+ this.ClinicianLabel+'s are currently meeting with other participants, please schedule an appointment for a different date or try again later.')
          this.checkInInfo();
        }
      }
    });
  }

  // Leave waiting room
  leaveConfirm() {
 const w_room_type=this.orgDetails.waitingRoomlevel;
    this.checkinService.leave_from_waiting_room(this.itemTobeUpdated).subscribe((data: any) => {
      if (data) {
        this.deleteConfirm = false;
        this.getOrganisationDetails();
        this.is_availabel_checkininfo = false;


      }

    });
  }


  leaveroom(id) {
this.patientCheckinData.clinicId=undefined;
this.patientCheckinData.clinicianId=undefined;
    this.deleteConfirm = true;
    this.itemTobeUpdated = id;
  }
  cancelLeave() {
    this.deleteConfirm = false;
  }

 




}