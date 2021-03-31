import { DatePipe } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { interval, Observable, Subscription } from 'rxjs';
import { Constants } from 'src/app/app.constants';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { MsgBoxComponent } from 'src/app/common/msg-box';
import { NewCaseComponent } from 'src/app/common/new-case/new-case.component';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { OrgService } from 'src/app/organization/org.service';
import { PatientService } from 'src/app/patient/patient.service';
import { AdminService } from 'src/app/user/admin.service';
import { UserService } from 'src/app/user/user.service';
import { checkininfo } from '../checkin-info';
import { CheckinService } from '../checkin.service';

@Component({
  selector: 'app-patient-checkin-casemanagement',
  templateUrl: './patient-checkin-casemanagement.component.html',
  styleUrls: ['./patient-checkin-casemanagement.component.css']
})
export class PatientCheckinCasemanagementComponent implements OnInit {

  @ViewChild('msgbox') msgbox: MsgBoxComponent;
  appUserdata: any = [];
  modalOption: NgbModalOptions = {};
  selectedCases: any;
  caseIdList: any;
  is_availabel_checkininfo: boolean;
  patientCaseList: any[] = [];
  savedCaseIds: string = "";
  public array: any[] = [];
  clinicScheduleInfo: any;
  btnDisable: boolean = false;
  browserType;
  ipAddress;
  dbSessionId: any;
  waitingRoomId: number;
  sessionId: any;
  isHoliday: boolean = false;
  orgDetails: any;
  patientCheckinData = new checkininfo();
  clinicList: any = [];
  usercheckininfo: any[];
  clinicId: number;
  firstPage: boolean = true;
  secondPage: boolean = false;
  is_error: boolean = false;
  itemTobeUpdated: any;
  deleteConfirm: boolean = false;
  clinicianid: number;
  isAddCheckin: boolean = true;
  labelStyle: string;
  private waitingRoomListUpdate: Subscription;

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
    private patientService: PatientService,
    private titleService: Title) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("WaitingRoom") + " | "+this.translateOrgSpecific.transform("PageTitle"));
    this.getclinicSchedule();
  }

  getclinicSchedule() {
    this.getCaseListForPatient();
    this.getOrganisationDetails();
    this.getClinicList();
    let connected:any;
    connected = this.apportisHubservice.connected.subscribe((status) => {
      if (status && this.apportisHubservice.connection) {
        if (this.apportisHubservice.connection) {
          this.apportisHubservice.connection.on('patientNotify', (objAppt: any, iscancel: any, userId: any) => {
            this.apportisHubservice.connection.off('patientNotify');
            if (objAppt) {
              if (userId != this.appUserdata.apportisUserId) {
                this.checkInInfo();
              } else {
                this.clear();
              }
            }
          });
          this.apportisHubservice.connection.on('ClinicianDisconnect', (objResult: any, isAppointment: any) => {
            this.apportisHubservice.connection.off('ClinicianDisconnect')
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

    this.waitingRoomListUpdate = interval(15000).subscribe(
      (val) => {
        //hide laoding spinner
        this.userService.isSpinnerHide.next(true);
        if(this.orgDetails != null && this.orgDetails != undefined)
        this.checkInInfo();
      }
    );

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

  getOrganisationDetails() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        this.orgDetails = data;
        this.getUserdetails();
      });
  }

  getUserdetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        this.appUserdata = info;
        this.checkInInfo();
      }
    });
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
        if (this.clinicList.length > 0) {
          this.patientCheckinData.clinicId = this.clinicList[0].clinicId;
          this.getClinicScheduleInfo();
        }
      });
  }

  checkInInfo() {
    const waitingroomlevel = this.orgDetails.waitingRoomlevel
    const patientId = this.appUserdata.apportisUserId;
    this.checkinService.getCheckInInfo(patientId, waitingroomlevel).subscribe((info: any) => {
      if (info) {
        //show loading spinner
        this.userService.isSpinnerHide.next(false);

        this.usercheckininfo = info;
        this.clinicianid = info.clinicianId;
        this.clinicId = info.clinicId;
        this.isAddCheckin = true;
        if (info.clinicianId != null) {
          this.is_availabel_checkininfo = true;
        }
        this.isAddCheckin = info.clinicId ? true : false;
      }

    });
  }

  onClinicChange(event) {
    this.patientCheckinData.clinicId = event.value;
    this.getClinicScheduleInfo();
  }


  getClinicScheduleInfo(){
    this.checkinService.getclinicScheduleData(this.patientCheckinData).subscribe((info: any) => {
      this.clinicScheduleInfo = info;
      if (info.clinicStatus != 'Open') {
        this.btnDisable = true;
      }
      else {
        this.btnDisable = false;
      }
      if (this.clinicScheduleInfo.clinicEmptyInfo[0].isHoliday) {
        this.isHoliday = true;
      }
      else {
        this.isHoliday = false;
      }
    })
  }

  onCancel() {
    this.router.navigate(['/app/dashboard']);
  }

  onNext() {
    this.firstPage = false;
    this.secondPage = true;
  }

  onPrev() {
    this.firstPage = true;
    this.secondPage = false;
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

  checkIn() {
    this.patientCheckinData.patientId = this.appUserdata.apportisUserId;
    this.patientCheckinData.waitingRoomType = this.orgDetails.waitingRoomlevel;
    this.patientCheckinData.caseIdList = this.array;
    if (this.orgDetails.waitingRoomlevel == Constants.ClinicWaitingRoomLevel && (this.patientCheckinData.clinicId != null || this.patientCheckinData.clinicId != undefined)) {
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
        if (this.orgDetails.waitingRoomlevel == Constants.ClinicWaitingRoomLevel) {
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('error', this.translateOrgSpecific.transform("CliniciansMeetingWithOtherParticipantsMsg"));
          this.checkInInfo();
        }
      }
    });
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


  // Leave waiting room
  leaveConfirm() {
    const w_room_type = this.orgDetails.waitingRoomlevel;
    this.checkinService.leave_from_waiting_room(this.itemTobeUpdated).subscribe((data: any) => {
      if (data) {
        this.deleteConfirm = false;
        this.clear();
      }
    });
  }
  clear() {
    this.caseIdList = "";
    this.selectedCases = null;
    this.getclinicSchedule();
    this.is_availabel_checkininfo = false;
    this.array = [];
    this.savedCaseIds = "";
    this.isAddCheckin = true;
    this.firstPage = true;
    this.secondPage = false;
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

  reconnect(element) {
    this.waitingRoomId = element.waitingRoomId;
    this.userService.getSessionIdForReconnectWaitingRoom(element.waitingRoomId).subscribe((data) => {
      if (data) {
        this.sessionId = element.tokBoxSessionId;
        this.dbSessionId = data.sessionId;
        this.clinicianid = data.clinicianId;
        if(data.userSwitchedError){
          this.notifier.notify("error", this.translateOrgSpecific.transform("ClinicianSwitchederror"));

        }
       else if(data.userBusy){
          this.notifier.notify("error", this.translateOrgSpecific.transform("UserBusyError"));
          this.checkInInfo();
        }
        else if (!data.isvalidSession) {
          this.notifier.notify("error", this.translateOrgSpecific.transform("Reconnectsessionexpired"));
          this.checkInInfo();


        }
        else if (data.onlineStatusError && data.onlineStatus == 'Busy' && element.patientSessionId == element.clinicianSessionId) {
          this.GetCurrentPosition();
        }
        else if (data.onlineStatusError) {
          if (data.onlineStatus != null && data.onlineStatus != undefined)
            this.notifier.notify("error", this.translateOrgSpecific.transform("Clinician") + "  is " + data.onlineStatus.toLowerCase() + ".");
          else
            this.notifier.notify("error", this.translateOrgSpecific.transform("ClinicianNotReadyMsg"));
        }
        else {
          this.GetCurrentPosition();
        }
      }
    });
  }
  GetCurrentPosition() {
    if (this.apportisHubservice.isConnected) {
      navigator.geolocation.getCurrentPosition(this.sendConnect.bind(this), () => {
        this.sendConnect(null);
      }, { timeout: 3000 });
    }
    else {
      this.msgbox.alert('', this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"));
    }
  }

  private sendConnect(position) {
    var latitude = 0;
    var longitude = 0;
    if (position) {
      latitude = position.coords.latitude;
      longitude = position.coords.longitude
    }
    this.patientService.reconnectClinicianWaitingRoom(this.clinicianid, this.waitingRoomId, this.sessionId, this.dbSessionId, latitude, longitude).subscribe((info: any) => {
      if (info) {
        this.userService.getUsername().subscribe((data) => {
          if (data) {
            const name = data.name;
            this.router.navigate(['/clientvideo/show', this.sessionId, name, this.dbSessionId, this.waitingRoomId, this.clinicianid]);
          }
        });
      }
      else {
        this.notifier.notify("error", this.translateOrgSpecific.transform("ClinicianNotReadyMsg"));
      }
    })
  }

}