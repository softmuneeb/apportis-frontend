import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/user/user.service';
import { Appointment } from '../appointment';
import { AppointmentService } from '../appointment.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { StringUtil } from 'src/app/common/utils/string.util';
import { NotifierService } from 'angular-notifier';
import { MsgBoxComponent } from 'src/app/common/msg-box';
import { AdminService } from 'src/app/user/admin.service';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { NgbModalOptions, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PatientCaseComponent } from 'src/app/common/patient-case/patient-case.component';
import { PatientService } from 'src/app/patient/patient.service';
import { Observable, interval, Subscription } from 'rxjs';
declare var $: any;

@Component({
  selector: 'app-patient-appointment-list',
  templateUrl: './patient-appointment-list.component.html',
  styleUrls: ['./patient-appointment-list.component.css']
})
export class PatientAppointmentListComponent implements OnInit {

  public apptList: any[]=[];
  public noAvailAppointment: boolean;
  private browserType;
  private ipAddress;
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;
  public cancelledapptList: any[] = [];
  public noCancelAppointment: boolean;
  public pastApptList: any[] = [];
  public noPastAppointment: boolean;
  role: string;
  @ViewChild('msgbox') msgbox: MsgBoxComponent;
  showAppointmentBtn: boolean = false;
  modalOption: NgbModalOptions = {};
  caseManagement: boolean = false;
  clinicianId: number = 0;
  isReconnect = false;
  sessionId: any;
  private appointmentListUpdate: Subscription;
  is_UniversityorSchoolOrg: boolean = false;
  dbSessionId: any;
  public currentpage: any;
  public past_CurrentPage: any;
  public cancel_CurrentPage: any;
  public page_schedule: any;
  public page_past: any;
  public page_cancelled: any;

  constructor(private userService: UserService
    , private appointmentService: AppointmentService
    , private router: Router
    , private notifier: NotifierService
    , private apportisService: ApportisHubService
    , private adminService: AdminService
    , private patientService: PatientService
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private modalService: NgbModal,
  ) { }

  ngOnInit() {
    this.checkCaseManagementOrgansation();
    this.getUserRole();
    this.getAppointmentList();
    //get  Scheduled appointment list  in every 15 seconds
    this.appointmentListUpdate = Observable.interval(15000).subscribe(
      (val) => {
        //hide loading spinner
        this.userService.isSpinnerHide.next(true);
        this.getAppointmentList();

      }
    );
  }

  checkCaseManagementOrgansation() {
    if (this.userService.CurrentUser) {
      if (this.userService.CurrentUser.isCaseManagement)
        this.caseManagement = true;
      if (this.userService.CurrentUser.orgType == Constants.University || this.userService.CurrentUser.orgType == Constants.School)
        this.is_UniversityorSchoolOrg = true;
    }
    else {
      let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.isCaseManagement)
            this.caseManagement = true;
          if (this.userService.CurrentUser.orgType == Constants.University || this.userService.CurrentUser.orgType == Constants.School)
            this.is_UniversityorSchoolOrg = true;
          userLoaded.unsubscribe();
        }
      })
    }

  }

  getUserRole() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.role = info.roles[0];
        if (this.role == Constants.Patient || this.role == Constants.Participants) {
          this.adminService.getClinicList().subscribe(
            (data: any) => {
              let d = data.filter(obj => (obj.isClientAppointmentBook == true))
              if (d.length) {
                this.showAppointmentBtn = true;
              }
            }
          )
        }
      }
    );
  }


  getAppointmentList() {

    this.appointmentService.getAppointments().subscribe(
      (data: any) => {
        //show loading spinner
        this.userService.isSpinnerHide.next(false);
        this.apptList = data;
        this.apptList.length == 0 ? this.noAvailAppointment = true : this.noAvailAppointment = false;
      }
    )

  }

  public connect(element: any) {
    this.isReconnect = false;
    this.userService.appointmentId = element.appointmentId;
    this.clinicianId = element.clinicianId;
    this.appointmentService.GetAppoinmentCanceledOrNot(element.appointmentId).subscribe((data: any) => {
      if (data.status) {
        this.notifier.notify("error", this.translateOrgSpecific.transform("AppoinmentConnectParticipantErrorMessage"));
      }
      else if (data.userBusy) {
        this.notifier.notify("error", this.translateOrgSpecific.transform("UserBusyError"));


      } else {
        if (this.apportisService.isConnected) {
          navigator.geolocation.getCurrentPosition(this.sendConnect.bind(this), () => {
            this.sendConnect(null);
          }, { timeout: 3000 });
        }
        else {
          this.msgbox.alert('', this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"));
        }
      }
    });
  }
  Reconnect(element) {
    this.isReconnect = true;
    this.userService.appointmentId = element.appointmentId;
    this.clinicianId = element.clinicianId;
    this.userService.getSessionIdForReconnect(element.clinicianId, element.appointmentId).subscribe((data) => {
      if (data) {
        this.sessionId = element.tokBoxSessionId;
        this.dbSessionId = data.sessionId;
        if (!data.isvalidSession) {
          this.notifier.notify("error", this.translateOrgSpecific.transform("Reconnectsessionexpired"));
          this.getAppointmentList();
        }
        else if (data.userBusy) {
          this.notifier.notify("error", this.translateOrgSpecific.transform("UserBusyError"));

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
    if (this.apportisService.isConnected) {
      navigator.geolocation.getCurrentPosition(this.sendConnect.bind(this), () => {
        this.sendConnect(null);
      }, { timeout: 3000 });
    }
    else {
      this.msgbox.alert('', this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"));
    }
  }
  private sendConnect(position) {
    //getting browser type and ipaddress
    this.browserType = this.getBrowserType();
    this.ipAddress = this.userService.getIpaddress();
    var latitude = 0;
    var longitude = 0;
    if (position) {
      latitude = position.coords.latitude;
      longitude = position.coords.longitude
    }
    if (this.isReconnect) {
      this.patientService.getReconnectToAppointmentByClient(this.clinicianId, this.userService.appointmentId, this.sessionId, this.dbSessionId, latitude, longitude).subscribe((info) => {
        if (info) {
          this.userService.getUsername().subscribe((namedata) => {
            this.router.navigate(['/app/clientvideo/show', this.sessionId, namedata.name, this.clinicianId]);
          });
        }
        else {
          this.notifier.notify("error", this.translateOrgSpecific.transform("ClinicianNotReadyMsg"));
        }
      });
    }
    else {
      this.appointmentService.checkIn(this.userService.appointmentId, latitude, longitude, this.ipAddress, this.browserType).subscribe((info: any) => {
        if (info.status) {
          this.userService.getUsername().subscribe((data) => {
            if (data) {
              const name = data.name;
              this.router.navigate(['/app/clientvideo/show', info.sessionId, name, this.clinicianId]);
            }
          });
        }
        else {
          this.notifier.notify("error", this.translateOrgSpecific.transform("ClinicianNotReadyMsg"));
        }
      })
    }
  }


  public getBrowserType() {
    const agent = window.navigator.userAgent.toLowerCase()
    switch (true) {
      case agent.indexOf('edge') > -1:
        return 'edge';
      case agent.indexOf('opr') > -1 && !!(<any>window).opr:
        return 'opera';
      case agent.indexOf('chrome') > -1 && !!(<any>window).chrome:
        return 'chrome';
      case agent.indexOf('trident') > -1:
        return 'ie';
      case agent.indexOf('firefox') > -1:
        return 'firefox';
      case agent.indexOf('safari') > -1:
        return 'safari';
      default:
        return 'other';
    }
  }
  // //Check if the user is 30 minute or less from their appointment time
  // checkAppointmentTime(item: any) {
  //   let userApptStartTime: Date = new Date(StringUtil.replaceAll(item.appointmentDt + ' ' + item.startTime, '-', '/'));
  //   let userApptEndTime: Date = new Date(StringUtil.replaceAll(item.appointmentDt + ' ' + item.endTime, '-', '/'));
  //   //convert everything to milisecond and compare.

  //   if (new Date().getTime() + 1800000 >= userApptStartTime.getTime() && new Date().getTime() < userApptEndTime.getTime())
  //     return true;
  //   else
  //     return false;

  // }

  public getDateValue(dt, time) {
    return StringUtil.replaceAll(dt, '-', '/') + ' ' + time;
  }

  public editAppointment(element) {
    this.router.navigate(['/app/appointment/info', element.appointmentId]);
  }

  delete() {
    this.appointmentService.cancelAppointment(this.itemTobeDeleted).subscribe(
      (data: any) => {
        this.getAppointmentList();
        this.notifier.notify('success', this.translateOrgSpecific.transform("AppointmentCancelledMsg"))
        this.deleteConfirm = false;
        this.getCancelledAppointmentList();
      });
  }
  cancelAppointment(element) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = element;
  }
  cancelDelete() {
    this.deleteConfirm = false;
  }

  getCancelledAppointmentList() {
    this.appointmentService.getCancelledAppointments().subscribe(
      (data: any) => {
        this.cancelledapptList = data;
        this.cancelledapptList.length == 0 ? this.noCancelAppointment = true : this.noCancelAppointment = false;
      }
    )
  }

  getPastAppointmentList() {
    this.appointmentService.getPastAppointmentList().subscribe(
      (data: any) => {
        this.pastApptList = data;
        this.pastApptList.length == 0 ? this.noPastAppointment = true : this.noPastAppointment = false;
      }
    )
  }

  addAppointment() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg'
    $('#app-ptnt').css('overflow', 'hidden')
    const dialogRef = this.modalService.open(PatientCaseComponent, this.modalOption);
    dialogRef.result.then((result) => {

    });
  }
  onClick(tabname) {
    if (tabname == Constants.Past)
      this.getPastAppointmentList();
    else if (tabname == Constants.Scheduled)
      this.getAppointmentList();
    else if (tabname == Constants.Cancelled)
      this.getCancelledAppointmentList();
  }
}