import { Component, OnInit } from '@angular/core';
import { Routes, RouterModule, Router } from '@angular/router';
import { WaitingRoomService } from '../waiting-room.service';
import { UserService } from 'src/app/user/user.service';
import { OrgService } from 'src/app/organization/org.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { PatientService } from 'src/app/patient/patient.service';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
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
  constructor(private router: Router,
    private waitingroomservice: WaitingRoomService,
    private userService: UserService,
    private orgservice: OrgService,
    private apportisHubservice: ApportisHubService,
    private patientService: PatientService,
    private notifier: NotifierService,
    private orgSpecific: TranslateOrgSpecificPipe,
  ) { }

  ngOnInit() {
    let a: string;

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
      // this.getpatientList();

    });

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


      this.waitingroomservice.GetHoldingCalls().subscribe(
        (data: any) => {
          if (data && data.length > 0) {
            data.forEach(element => {
              if (element.reconnect) {
                this.is_patient_availabel = true;

                if (this.patientList.length > 0) {
                  this.patientList.unshift(element);

                }
                else {
                  this.patientList.push(element);


                }

              }

            });
          }


        });

    });
  }
  connect(element) {
    this.patientService.connectPatientWaitingRoom(element.patientId, this.clinicianId, element.waitingRoomId).subscribe((info: any) => {
      if (info) {
        if (info.validCall) {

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
            if (!data.isvalidSession) {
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


}
