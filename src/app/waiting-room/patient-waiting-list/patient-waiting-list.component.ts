import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { WaitingRoomService } from '../waiting-room.service';
import { UserService } from 'src/app/user/user.service';
import { OrgService } from 'src/app/organization/org.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { PatientService } from 'src/app/patient/patient.service';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { interval, Observable, Subscription } from 'rxjs';
import { Constants } from 'src/app/app.constants';
import { Title } from '@angular/platform-browser';
@Component({
  selector: 'app-patient-waiting-list',
  templateUrl: './patient-waiting-list.component.html',
  styleUrls: ['./patient-waiting-list.component.css'],

})

export class PatientWaitingListComponent implements OnInit {
  appUserdata: any = [];
  orgDetails: any = [];
  clinicianId: any;
  patientList: any[] = [];
  is_patient_availabel: boolean = false;
  waitingroomlevel: any;
  licencenumber: any;
  name: string;
  isCaseManagement: boolean = false;
  private waitingRoomListUpdate: Subscription;

  constructor(private router: Router,
    private waitingroomservice: WaitingRoomService,
    private userService: UserService,
    private orgservice: OrgService,
    private apportisHubservice: ApportisHubService,
    private patientService: PatientService,
    private notifier: NotifierService,
    private orgSpecific: TranslateOrgSpecificPipe,
    private titleService: Title
  ) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.orgSpecific.transform("WaitingRoom") + " | "+this.orgSpecific.transform("PageTitle"));
    let a: string;
    this.getOrganisationDetails();
    this.getUserdetails();
    let connected :any;
     connected = this.apportisHubservice.connected.subscribe((status) => {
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
    });

    this.waitingRoomListUpdate = interval(15000).subscribe(
      (val) => {
        //hide laoding spinner
        this.userService.isSpinnerHide.next(true);
        this.getpatientList();
      }
    );
  }

  getUserdetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        if (info.isCaseManagement)
          this.isCaseManagement = true;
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
        //show loading spinner
        this.userService.isSpinnerHide.next(false);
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
        if(info.roleSwitchedError){
          this.notifier.notify("error", this.orgSpecific.transform("ClinicianSwitchederror"));

        }
      else  if (info.userBusy) {
          this.notifier.notify("error", this.orgSpecific.transform("UserBusyError"));
        }
        else if (info.validCall) {
          this.userService.getUserLicenceNumberandName(this.clinicianId).subscribe((data) => {
            if (data) {
              this.name = data.firstName + " " + data.lastName
              if (this.isCaseManagement) {
                this.router.navigate(['/clinicianvideo/casemanagement/show', info.sessionId, element.patientId, element.waitingRoomId, this.name, 0]);
              }
              else {
                this.router.navigate(['/clinicianvideo/show', info.sessionId, element.patientId, element.waitingRoomId, this.name, 0]);
              }
            }
          });
        }
        else {
          this.notifier.notify("error", this.orgSpecific.transform("ErrorInvalidWaitingRoomCall"))
          this.getpatientList();
        }
      }
      else {
        this.notifier.notify("error", this.orgSpecific.transform("ClientIsNotReady"))
      }
    });
  }

  //Reconnect  Video
  Reconnect(element) {
    this.userService.getUserLicenceNumberandName().subscribe((name_data) => {
      if (name_data) {
        const name = name_data.firstName + " " + name_data.lastName;
        this.userService.getSessionIdForReconnectWaitingRoom(element.waitingRoomId).subscribe((data) => {
          if (data) {
            const sessionId = element.tokBoxSessionId;
            var sid = data.sessionId;
            if(data.userSwitchedError){
              this.notifier.notify("error", this.orgSpecific.transform("ClientSwitchederror"));

            }
            else if (data.userBusy) {
              this.notifier.notify("error", this.orgSpecific.transform("UserBusyError"));
              this.getpatientList();
            }
            else if (!data.isvalidSession) {
              this.notifier.notify("error", this.orgSpecific.transform("Reconnectsessionexpired"));
              this.getpatientList();
            }
            else {
              this.patientService.reconnectPatientWaitingRoom(element.patientId, this.clinicianId, element.waitingRoomId, sessionId, sid).subscribe((info: any) => {
                if (this.isCaseManagement) {
                  this.router.navigate(['/clinicianvideo/casemanagement/show', sessionId, element.patientId, element.waitingRoomId, name, sid]);
                }
                else {
                  this.router.navigate(['/clinicianvideo/show', sessionId, element.patientId, element.waitingRoomId, name, sid]);
                }
              });
            }
          }
        });
      }
    });
  }

  redirectToProfile(patientId){
    window.open('/clinicianvideo/participantprofile/'+patientId)
  }
}
