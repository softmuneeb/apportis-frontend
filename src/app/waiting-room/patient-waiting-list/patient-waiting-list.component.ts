import { Component, OnInit } from '@angular/core';
import { Routes, RouterModule, Router } from '@angular/router';
import { WaitingRoomService } from '../waiting-room.service';
import { UserService } from 'src/app/user/user.service';
import { OrgService } from 'src/app/organization/org.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { PatientService } from 'src/app/patient/patient.service';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
@Component({
  selector: 'app-patient-waiting-list',
  templateUrl: './patient-waiting-list.component.html',
  styleUrls: ['./patient-waiting-list.component.css']
})
export class PatientWaitingListComponent implements OnInit {


  appUserdata: any = [];
  orgDetails: any = [];
  clinicianId: any;
  patientList: any = [];
  is_patient_availabel: boolean = false;
  waitingroomlevel: any;
  licencenumber: any;
  name: string;
  ClientLabel: string = Constants.Client;

  constructor(private router: Router,
    private waitingroomservice: WaitingRoomService,
    private userService: UserService,
    private orgservice: OrgService,
    private apportisHubservice: ApportisHubService,
    private patientService: PatientService,
    private notifier: NotifierService) { }

  ngOnInit() {
    this.getOrganisationDetails();
    this.getUserdetails();
    let connected = this.apportisHubservice.connected.subscribe((status) => {
      if (status && this.apportisHubservice.connection) {
        if (this.apportisHubservice.connection) {

          this.apportisHubservice.connection.on('waitingRoomCheckedIn', (objAppt: any, name: any, is_updation: any) => {
            if (objAppt) {
              this.getpatientList();
            }
          });
        }
        if (connected)
          connected.unsubscribe();
      }
      this.getpatientList();

    });

    this.getOrgisCAAorNot();
  }

  public getOrgisCAAorNot() {

    if (this.userService.CurrentUser) {

      if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
        this.ClientLabel = Constants.Participants;
      }
    }
    else {
      let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
            this.ClientLabel = Constants.Participants;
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
        this.clinicianId = this.appUserdata.apportisUserId;


      }
    });
  }

  getOrganisationDetails() {

    this.orgservice.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        this.orgDetails = data;
        this.waitingroomlevel = this.orgDetails.waitingRoomlevel;
        this.getpatientList();

      });
  }

  getpatientList() {
    this.waitingroomservice.getpatientList(this.waitingroomlevel).subscribe((list: any) => {
      if (list) {

        if (list.length > 0) {
          this.is_patient_availabel = true;
          list.forEach(wr_obj => {
            var tempDate = new Date(wr_obj.checkinTime).toLocaleString("en-US")
            wr_obj.checkinTime = new Date(tempDate + ' UTC');
          });
          this.patientList = list;

        }
        else {
          this.is_patient_availabel = false;
        }
      } else {
        this.is_patient_availabel = false;
      }
    });
  }
  connect(element) {


    this.patientService.connectPatientWaitingRoom(element.patientId, this.clinicianId, element.waitingRoomId).subscribe((info: any) => {
      if (info) {
        this.userService.getUserLicenceNumberandName(this.clinicianId).subscribe((data) => {
          if (data) {
            this.name = data.firstName + " " + data.lastName
            this.router.navigate(['/clinicianvideo/show', info.sessionId, element.patientId, element.waitingRoomId, this.name]);
          }
        });
      }
      else {
        this.notifier.notify("error", this.ClientLabel + "  is not ready yet. Please try again after sometime.")
      }
    });
  }
}
