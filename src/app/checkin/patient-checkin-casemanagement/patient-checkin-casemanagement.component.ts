import { Component, OnInit, ViewChild } from '@angular/core';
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
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { BehaviorSubject } from 'rxjs';
import { NgbModalOptions, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PatientCaseComponent } from 'src/app/common/patient-case/patient-case.component';
import { DatePipe } from '@angular/common';
import { MsgBoxComponent } from 'src/app/common/msg-box';
import { EmptyClinicsMsgPopoupComponent } from '../empty-clinics-msg-popoup/empty-clinics-msg-popoup.component';
import { NewCaseComponent } from 'src/app/common/new-case/new-case.component';
import { PatientService } from 'src/app/patient/patient.service';

@Component({
  selector: 'app-patient-checkin-casemanagement',
  templateUrl: './patient-checkin-casemanagement.component.html',
  styleUrls: ['./patient-checkin-casemanagement.component.css']
})
export class PatientCheckinCasemanagementComponent implements OnInit {

  @ViewChild('msgbox') msgbox: MsgBoxComponent;
  is_checkin: boolean = false;
  timeLeft: number = 60;
  interval;
  clinicList: any = [];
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
  clinicianPlaceHolder: string;
  isCaseManagement: boolean = false;
  modalOption: NgbModalOptions = {};
  selectedCases: any;
  caseIdList: any;
  clinicLabelPlaceHolder = this.translateOrgSpecific.transform("Select") + " " + this.translateOrgSpecific.transform("Clinic");
  currentDt: any = new Date();
  clinicIdList: any = [];
  EmptyClinicDetails: any = [];
  orgName: string;


  patientCaseList: any[] = [];
  savedCaseIds: string = "";
  public array: any[] = [];
  clinicScheduleIfo: any;
  btnDisable: boolean = false;
  browserType;
  ipAddress;
  dbSessionId:any;
  waitingRoomId:number;
  sessionId:any;
  isHoliday: boolean = false;



  constructor(private router: Router,
    private adminService: AdminService,
    private appointmentService: AppointmentService,
    private userService: UserService,
    private orgService: OrgService,
    public datepipe: DatePipe,
    private checkinService: CheckinService,
    private notifier: NotifierService,
    private apportisHubservice: ApportisHubService,
    private translateOrgSpecific: TranslateOrgSpecificPipe,
    private modalService: NgbModal,
    private patientService:PatientService,

  ) { }

  ngOnInit() {
    this.getclinicSchedule();

  }


  getclinicSchedule() {
    this.clinicianPlaceHolder = this.translateOrgSpecific.transform("SelectClinician");
    this.getCaseListForPatient();
          this.getOrganisationDetails();
          this.getClinicList();
          let connected = this.apportisHubservice.connected.subscribe((status) => {
            if (status && this.apportisHubservice.connection) {
              if (this.apportisHubservice.connection) {
                this.apportisHubservice.connection.on('patientnotify', (objAppt: any, iscancel: any, userId: any) => {
                  if (objAppt) {
                    if (userId != this.appUserdata.apportisUserId) {
                      this.checkInInfo();
                    }
                  }
                });
                this.apportisHubservice.connection.on('ClinicianDisconnect', (objResult: any, isAppointment: any) => {
                  if (objResult && !isAppointment) {
                    this.caseIdList = "";
                    this.selectedCases = null;
                    this.getOrganisationDetails();
                    this.is_availabel_checkininfo = false;
                  }
                });
              }
              if (connected)
                connected.unsubscribe();
            }
          });

  }

  getCaseListForPatient(type: string = "") {
    this.appointmentService.getCaseListForPatient().subscribe(
      (data: any) => {
        this.patientCaseList = data;
        var ids = [];
        if (this.savedCaseIds != "")
          ids = this.savedCaseIds.split(",");
        if (type == "callback" || ids.length > 0) {
          this.patientCaseList.forEach(element => {
            if (this.array.length > 0) {
              const found = this.array.find(ele => ele.case_id == element.case_id);
              if (found) {
                element.isHighlight = true;
              }
            }
            if (ids.length > 0) {
              const found = ids.find(ele => ele == element.case_id);
              if (found) {
                element.isHighlight = true;
                var casedata = { case_id: Number(found) };
                this.array.push(casedata);
              }
            }
          });
        }
      }
    )
  }

  
  getSelectedCaseDetails(caseIDlist) {
    this.appointmentService.getSelectedCaseDetails(caseIDlist).subscribe((info: any) => {
      this.selectedCases = info;
      if (this.selectedCases.length > 0) {
        this.is_checkin = true;
      }
    })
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

      this.clinicianid = info.clinicianId;
      this.clinicId = info.clinicId;

      if (info.clinicianId != null) {
        this.is_availabel_checkininfo = true;
      }
    });
  }


  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
         this.clinicList = data;
         if(this.clinicList.length>0){
          this.patientCheckinData.clinicId = this.clinicList[0].clinicId;
        }
      });
  }

  checkIn() {

    this.patientCheckinData.patientId = this.appUserdata.apportisUserId;
    this.patientCheckinData.waitingRoomType = this.orgDetails.waitingRoomlevel;
      this.patientCheckinData.caseIdList = this.array;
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
            this.notifier.notify('success', this.translateOrgSpecific.transform("CheckinSavedMsg"));
            this.checkInInfo();
          }
        });
      }
      else {
        if (this.orgDetails.waitingRoomlevel == Constants.ClinicianWaitingRoomLevel) {
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('error', this.translateOrgSpecific.transform("ClinicianMeetingWithOtherParticipantsMsg"));
          this.checkInInfo();
        }
        else if (this.orgDetails.waitingRoomlevel == Constants.ClinicWaitingRoomLevel) {
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('error', this.translateOrgSpecific.transform("CliniciansMeetingWithOtherParticipantsMsg"));
          this.checkInInfo();
        }
      }
    });
  }

  // Leave waiting room
  leaveConfirm() {
    const w_room_type = this.orgDetails.waitingRoomlevel;
    this.checkinService.leave_from_waiting_room(this.itemTobeUpdated).subscribe((data: any) => {
      if (data) {
        this.deleteConfirm = false;
        this.caseIdList = "";
        this.selectedCases = null;
        this.getclinicSchedule();
        this.is_availabel_checkininfo = false;
        this.array = [];
        this.savedCaseIds = "";
      }
    });
  }


  leaveroom(id) {
    this.patientCheckinData.clinicId = undefined;
    this.patientCheckinData.clinicianId = undefined;
    this.deleteConfirm = true;
    this.itemTobeUpdated = id;
  }
  cancelLeave() {
    this.deleteConfirm = false;
  }

  // reconnect(element) {
  //   this.userService.getUsername().subscribe((namedata) => {
  //     if (namedata) {
  //       const name = namedata.name;
  //       this.userService.getSessionIdForReconnectWaitingRoom(element.waitingRoomId).subscribe((data) => {
  //         if (data) {
  //           const sessionId = data.videoSessionId;
  //           var sid = data.sessionId;
  //           if (!data.isvalidSession) {
  //             this.notifier.notify("error", this.translateOrgSpecific.transform("Reconnectsessionexpired"));
  //             this.checkInInfo();
  //           }
  //           else {
  //             this.router.navigate(['/app/clientvideo/show', sessionId, name, sid, element.waitingRoomId]);
  //           }
  //         }
  //       });
  //     }
  //   });
  // }


  reconnect(element) {
    this.waitingRoomId=element.waitingRoomId;
    this.userService.getSessionIdForReconnectWaitingRoom(element.waitingRoomId).subscribe((data) => {
      if (data) {
        this.sessionId = data.videoSessionId;
        this.dbSessionId = data.sessionId;
        this.clinicianid=data.clinicianId;
        if (!data.isvalidSession) {
          this.notifier.notify("error", this.translateOrgSpecific.transform("Reconnectsessionexpired"));
          this.checkInInfo();
        }
        else {
          if (this.apportisHubservice.isConnected) {
            navigator.geolocation.getCurrentPosition(this.sendConnect.bind(this), () => {
              this.sendConnect(null);
            }, { timeout: 3000 });
          }
          else {
            this.msgbox.alert('', this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"));
          }
        }
      }
    });
  }

  private sendConnect(position) {
    var latitude = 0;
    var longitude = 0;
    if (position) {
      latitude = position.coords.latitude;
      longitude = position.coords.longitude
    }
    this.patientService.reconnectClinicianWaitingRoom(this.clinicianid,this.waitingRoomId,this.sessionId,this.dbSessionId,latitude,longitude).subscribe((info: any) => {
      if (info) {
        this.userService.getUsername().subscribe((data) => {
          if (data) {
            const name = data.name;
            this.router.navigate(['/app/clientvideo/show', this.sessionId, name, this.dbSessionId, this.waitingRoomId]);
          }
        });
      }
      else {
        this.notifier.notify("error", this.translateOrgSpecific.transform("ClinicianNotReadyMsg"));
      }
    })
  }

  getClinicScheduleInfo(event){
    this.patientCheckinData.clinicId = event.value;
    this.checkinService.getclinicScheduleData(this.patientCheckinData).subscribe((info: any) => {
      this.clinicScheduleIfo = info;
      if(info.clinicStatus != 'Open'){
        this.btnDisable = true;
      }
      else{
        this.btnDisable = false;
      }
      if(this.clinicScheduleIfo.clinicEmptyInfo[0].isHoliday){
        this.isHoliday = true;
      }
      else{
        this.isHoliday = false;
      }
    })
  }


  public setcurrentlyClickedCardIndex(caseData) {
    //select or deselect
    const index = this.patientCaseList.indexOf(caseData)
    this.patientCaseList[index].isHighlight = !this.patientCaseList[index].isHighlight;
    // Return Selected array
    const array_index = this.array.findIndex(d => d.case_id === caseData.case_id);
    const found = this.array.find(ele => ele.case_id == caseData.case_id);
    if (found) {
      this.array.splice(array_index, 1);
    }
    else {
      this.array.push(caseData)
    }

  }


  onCancel(){
    this.router.navigate(['/app/dashboard']);
  }


  addReason() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    const dialogRef = this.modalService.open(NewCaseComponent, this.modalOption);
    dialogRef.result.then((result) => {
      if (result != "Modal Closed") {
        this.savedCaseIds = result;
        this.getCaseListForPatient("callback");
      }
    });
  }

}