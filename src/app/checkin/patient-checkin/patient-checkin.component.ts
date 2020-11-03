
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
import { PatientService } from 'src/app/patient/patient.service';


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
  dbSessionId:any;
  waitingRoomId:number;
  sessionId:any;

  clinicScheduleInfo: any;
  btnDisable: boolean = false;
  isHoliday: boolean = false;


  constructor(private router: Router,
    private adminService: AdminService,
    private appointmentService: AppointmentService,
    private userService: UserService,
    private patientService:PatientService,
    private orgService: OrgService,
    public datepipe: DatePipe,
    private checkinService: CheckinService,
    private notifier: NotifierService,
    private apportisHubservice: ApportisHubService,
    private translateOrgSpecific: TranslateOrgSpecificPipe,
    private modalService: NgbModal,


  ) { }

  ngOnInit() {
    this.getclinicSchedule();

  }


  getclinicSchedule() {
    this.clinicianPlaceHolder = this.translateOrgSpecific.transform("SelectClinician");
    // this.checkinService.getclinicSchedule(this.patientCheckinData).subscribe((info: any) => {
    //   if (info) {
    //     this.orgName = info.orgName;

    //     this.clinicIdList = info.clinicIdList;
    //     this.EmptyClinicDetails = info.clinicEmptyInfo;

    //     if (this.clinicIdList.length > 0) {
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

    //     }
    //     else {
    //       this.checkEmptyWaitingRoom();
    //     }
    //   }
    // });
  }

  // checkEmptyWaitingRoom() {
  //   var clinican = Constants.Clinician;
  //   var location = Constants.Clinic;
  //   if (this.userService.CurrentUser) {
  //     if (this.userService.CurrentUser.isCaseManagement) {
  //       this.isCaseManagement = true;
  //       clinican = Constants.CaseManager;
  //       location = Constants.DropInCenter;
  //     }

  //     this.EmptyMessagePopup();

  //   }
  //   else {
  //     let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
  //       if (this.userService.CurrentUser) {
  //         if (this.userService.CurrentUser.isCaseManagement) {
  //           this.isCaseManagement = true
  //           clinican = Constants.CaseManager;
  //           location = Constants.DropInCenter;
  //         }

  //         this.EmptyMessagePopup();

  //         userLoaded.unsubscribe();
  //       }
  //     })
  //   }
  // }

  // EmptyMessagePopup() {

  //   const dialogRef = this.modalService.open(EmptyClinicsMsgPopoupComponent, this.modalOption);
  //   dialogRef.componentInstance.Emptydata = this.EmptyClinicDetails;
  //   dialogRef.componentInstance.orgName = this.orgName;

  //   dialogRef.result.then((result) => {
  //     if (result) {
  //     }
  //   });

  // }

  // checkCaseManagementOrgansation() {
  //   if (this.userService.CurrentUser) {
  //     if (this.userService.CurrentUser.isCaseManagement)
  //       this.isCaseManagement = true
  //   }
  //   else {
  //     let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
  //       if (this.userService.CurrentUser) {
  //         if (this.userService.CurrentUser.isCaseManagement)
  //           this.isCaseManagement = true
  //         userLoaded.unsubscribe();
  //       }
  //     })
  //   }
  //   if (this.clinicList.length > 0) {
  //     this.patientCheckinData.clinicId = this.clinicList[0].clinicId;

  //   }
  //   if (this.isCaseManagement && !this.is_availabel_checkininfo) {
  //     this.changeReason();
  //   }

  // }

  // getSelectedCaseDetails(caseIDlist) {
  //   this.appointmentService.getSelectedCaseDetails(caseIDlist).subscribe((info: any) => {
  //     this.selectedCases = info;
  //     if (this.selectedCases.length > 0) {
  //       this.is_checkin = true;
  //     }
  //   })
  // }

  // changeReason() {
  //   this.modalOption.backdrop = 'static';
  //   this.modalOption.keyboard = false;
  //   this.modalOption.size = 'lg'
  //   const dialogRef = this.modalService.open(PatientCaseComponent, this.modalOption);
  //   dialogRef.componentInstance.data = this.translateOrgSpecific.transform("WaitingRoom");
  //   dialogRef.componentInstance.caseIds = this.caseIdList;
  //   dialogRef.result.then((result) => {
  //     if (result) {
  //       this.caseIdList = result;
  //       this.getSelectedCaseDetails(result);
  //     }

  //   });

  // }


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

   //   this.checkCaseManagementOrgansation();

    });

  }


  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        if(data){
          this.clinicList = data;
          this.patientCheckinData.clinicId = this.clinicList[0].clinicId;
        }
       // this.clinicList = data.filter(x => this.clinicIdList.map(y => y).includes(x.clinicId));
      });
  }

  getClinicianList(event: any) {
    const clinicid = event.itemData.clinicId;
    this.checkinService.getClinicianList(clinicid).subscribe((data: any) => {
      this.clinicianlist = data;
    });
  }

  getClinicScheduleInfo(event){
    this.patientCheckinData.clinicId = event.value;
    this.checkinService.getclinicScheduleData(this.patientCheckinData).subscribe((info: any) => {
      if(info){
        this.clinicScheduleInfo = info;
        if(info.clinicStatus != 'Open'){
          this.btnDisable = true;
        }
        else{
          this.btnDisable = false;
          this.getClinicianList(event);
        }
        
        if(this.clinicScheduleInfo.clinicEmptyInfo[0].isHoliday){
          this.isHoliday = true;
        }
        else{
          this.isHoliday = false;
        }
      }
     
    })
  }


  checkIn() {

    this.patientCheckinData.patientId = this.appUserdata.apportisUserId;
    this.patientCheckinData.waitingRoomType = this.orgDetails.waitingRoomlevel;
    // if (this.isCaseManagement) {
    //   this.patientCheckinData.caseIdList = this.selectedCases;

    // }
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
        this.getOrganisationDetails();
        this.is_availabel_checkininfo = false;
        if (this.clinicList.length > 0) {
              this.patientCheckinData.clinicId = this.clinicList[0].clinicId;        
            }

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
}