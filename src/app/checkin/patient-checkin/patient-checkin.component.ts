
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/user/admin.service';
import { UserService } from 'src/app/user/user.service';
import { OrgService } from 'src/app/organization/org.service';
import { Constants } from 'src/app/app.constants';
import { CheckinService } from '../checkin.service';
import { checkininfo } from '../checkin-info';
import { NotifierService } from 'angular-notifier';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Observable, Subscription } from 'rxjs';
import { NgbModalOptions, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';
import { MsgBoxComponent } from 'src/app/common/msg-box';
import { PatientService } from 'src/app/patient/patient.service';
import { Title } from '@angular/platform-browser';


@Component({
  selector: 'app-patient-checkin',
  templateUrl: './patient-checkin.component.html',
  styleUrls: ['./patient-checkin.component.css']
})
export class PatientCheckinComponent implements OnInit {

  @ViewChild('msgbox') msgbox: MsgBoxComponent;
  is_checkin: boolean = false;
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
  browserType;
  ipAddress;
  dbSessionId: any;
  waitingRoomId: number;
  sessionId: any;
  clinicScheduleInfo: any;
  btnDisable: boolean = false;
  isHoliday: boolean = false;
  private waitingRoomListUpdate: Subscription;
  user_role: string = 'Clinician';
  isUniversity_Or_School: boolean = false;
  socialWorkeravailble: boolean = false;
  GeneralHoursShow: boolean = false;
  constructor(private router: Router,
    private adminService: AdminService,
    private userService: UserService,
    private patientService: PatientService,
    private orgService: OrgService,
    public datepipe: DatePipe,
    private checkinService: CheckinService,
    private notifier: NotifierService,
    private apportisHubservice: ApportisHubService,
    private translateOrgSpecific: TranslateOrgSpecificPipe,
    private titleService: Title
  ) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("WaitingRoom") + Constants.ApportisTitle);
    this.getclinicSchedule();
  }

  getclinicSchedule() {
    this.clinicianPlaceHolder = this.translateOrgSpecific.transform("SelectClinician");
    this.getOrganisationDetails();
    // this.getClinicList();
    let connected: any;
    connected = this.apportisHubservice.connected.subscribe((status) => {
      if (status && this.apportisHubservice.connection) {
        if (this.apportisHubservice.connection) {
          this.apportisHubservice.connection.on('patientNotify', (objAppt: any, iscancel: any, userId: any) => {
            this.apportisHubservice.connection.off('patientNotify')
            if (objAppt) {
              if (userId != this.appUserdata.apportisUserId) {
                this.checkInInfo();
              }
              else {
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

    this.waitingRoomListUpdate = Observable.interval(15000).subscribe(
      (val) => {
        //hide laoding spinner
        this.userService.isSpinnerHide.next(true);
        if (this.orgDetails != null && this.orgDetails != undefined)
          this.checkInInfo();
      }
    );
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
        if (data.organizationType == Constants.University || data.organizationType == Constants.School) {
          this.isUniversity_Or_School = true;
        }
        else {
          this.isUniversity_Or_School = false;

        }
        this.getClinicList();
        this.getUserdetails();
      });
  }

  checkInInfo() {
    const waitingroomlevel = this.orgDetails.waitingRoomlevel
    const patientId = this.appUserdata.apportisUserId;
    this.checkinService.getCheckInInfo(patientId, waitingroomlevel).subscribe((info: any) => {
      //show loading spinner
      this.userService.isSpinnerHide.next(false);
      this.usercheckininfo = info;
      this.clinicianid = info.clinicianId;
      this.clinicId = info.clinicId;
      if(info.clinicId){
        this.GeneralHoursShow=false;

      }
      else{
        this.GeneralHoursShow=true;
      }
      if (info.clinicianId != null) {
        this.is_availabel_checkininfo = true;
      }
    });
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        if (data) {
          this.clinicList = data;
          if (this.clinicList.length > 0) {
            this.patientCheckinData.clinicId = this.clinicList[0].clinicId;
            this.onClinicChange(this.clinicList[0].clinicId);
          }
        }
      });
  }

  getClinicianList(clinicId) {
    //const clinicid = event.itemData.clinicId;
    this.checkinService.getClinicianList(clinicId).subscribe((data: any) => {
      this.clinicianlist = data;
    });
  }

  onClinicChange(event) {
    this.patientCheckinData.clinicId = event;
    if (this.isUniversity_Or_School) {
      // this.socialWorkeravailble = false;
      this.checkinService.getSocialWorkerAvailable(event).subscribe((data: any) => {
        if (data) {
          this.socialWorkeravailble = true;
        }
        else{
          this.socialWorkeravailble = false;
        }
        this.getClinicScheduleInfo();
      });
    }
    else {
      this.getClinicScheduleInfo();
    }
  }
  getClinicScheduleInfo() {
    this.checkinService.getclinicScheduleData(this.patientCheckinData).subscribe((info: any) => {
      if (info) {
        this.clinicScheduleInfo = info;
        if (info.clinicStatus != 'Open') {
          this.btnDisable = true;
        }
        else {
          this.btnDisable = false;
          this.getClinicianList(this.patientCheckinData.clinicId);
        }
        if (this.clinicScheduleInfo.clinicEmptyInfo[0].isHoliday) {
          this.isHoliday = true;
        }
        else {
          this.isHoliday = false;
        }
      }
    })
  }

  checkIn() {
    this.patientCheckinData.patientId = this.appUserdata.apportisUserId;
    this.patientCheckinData.waitingRoomType = this.orgDetails.waitingRoomlevel;
    this.patientCheckinData.is_social_worker = this.user_role == 'Social Worker' ? true : false;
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
        this.clear();
      }
    });
  }

  clear() {
    this.caseIdList = "";
    this.selectedCases = null;
    this.GeneralHoursShow=true;
    this.is_availabel_checkininfo = false;
    this.getOrganisationDetails();
    // this.is_availabel_checkininfo = false;
    // if (this.clinicList.length > 0) {
    //   this.patientCheckinData.clinicId = this.clinicList[0].clinicId;
    //   this.onClinicChange(this.clinicList[0].clinicId);
    // }
    this.user_role = Constants.Clinician;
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
        else if (data.userBusy) {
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
            this.notifier.notify("error", this.translateOrgSpecific.transform("Clinician") + "  is  " + data.onlineStatus.toLowerCase() + ".");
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