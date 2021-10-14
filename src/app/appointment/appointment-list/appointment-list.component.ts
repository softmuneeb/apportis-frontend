import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';
import { AppointmentService } from '../appointment.service';
import { MsgBoxComponent } from 'src/app/common/msg-box';
import { NotifierService } from 'angular-notifier';
import { PatientService } from 'src/app/patient/patient.service';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { CasemanagerCasePopupComponent } from 'src/app/common/casemanager-case-popup/casemanager-case-popup.component';
import { Observable, Subscription } from 'rxjs';
import { StringUtil } from 'src/app/common/utils/string.util';
import { Title } from '@angular/platform-browser';
import { interval } from 'rxjs';
declare var $: any;
@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {
  deleteConfirm = false;
  itemTobeDeleted: any;
  public displayedColumns: string[] = ['appointmentDt', 'patientName', 'startTime', 'endTime', 'isPatientCheckedIn', 'appointmentId', 'appointmentdl'];
  public apptList: any[] = [];
  public noAvailAppointment: boolean;
  public pastApptList: any[] = [];
  public noPastAppointment: boolean;
  public cancelledapptList: any[] = [];
  public noCancelAppointment: boolean;
  public is_case_mgmt = false;
  public CaseMgmtApptList: any = [];
  public is_case_manger = false;
  public scroll_hidden = false;
  is_UniversityorSchoolOrg = false;
  public currentpage: any;
  public past_CurrentPage: any;
  public cancel_CurrentPage: any;
  modalOption: NgbModalOptions = {};
  private appointmentListUpdate: Subscription;
  public page_schedule: any;
  public page_past: any;
  public page_cancelled: any;
  @ViewChild('msgbox') msgbox: MsgBoxComponent;
  app_user_role: string;
  constructor(private appointmentService: AppointmentService
    , private router: Router
    , private userService: UserService
    , private patientService: PatientService
    , private notifier: NotifierService
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private modalService: NgbModal
    , private titleService: Title) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.translateOrgSpecific.transform('Appointments') + ' | ' + this.translateOrgSpecific.transform('PageTitle'));
    const time = new Date();
    this.getAppointmentList();
    this.isCaseManagementOrgansation();
    this.appointmentListUpdate = interval(15000).subscribe(
      (val) => {
        // hide laoding spinner
        this.userService.isSpinnerHide.next(true);
        this.getAppointmentList();
      }
    );
    this.userInfo();
  }
  userInfo() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.app_user_role = info.roles[0];
      });
  }
  isCaseManagementOrgansation() {
    if (this.userService.CurrentUser) {
      if (this.userService.CurrentUser.isCaseManagement) {
        this.is_case_mgmt = true;
      }
      if (this.userService.CurrentUser.orgType == Constants.University || this.userService.CurrentUser.orgType == Constants.School || this.userService.CurrentUser.orgType == Constants.SchoolDistrict) {
        this.is_UniversityorSchoolOrg = true;
      }
    } else {
      const userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.isCaseManagement) {
            this.is_case_mgmt = true;
          }
          if (this.userService.CurrentUser.orgType == Constants.University || this.userService.CurrentUser.orgType == Constants.School || this.userService.CurrentUser.orgType == Constants.SchoolDistrict) {
            this.is_UniversityorSchoolOrg = true;
          }
          userLoaded.unsubscribe();
        }
      });
    }
  }
  getAppointmentList() {
    this.appointmentService.getAppointments().subscribe(
      (data: any) => {
        // show loading spinner
        this.userService.isSpinnerHide.next(false);
        this.apptList = data;
        this.apptList.length == 0 ? this.noAvailAppointment = true : this.noAvailAppointment = false;
      }
    );
  }

  // Reconect Video
  Reconnect(element) {
    this.userService.getUserLicenceNumberandName().subscribe((namedata) => {
      if (namedata) {
        const name = namedata.firstName + ' ' + namedata.lastName;
        this.userService.getSessionIdForReconnect(0, element.appointmentId).subscribe((data) => {
          if (data) {
            const sessionId = element.tokBoxSessionId;
            const sid = data.sessionId;
            const county = data.county != '' ? data.county : 0;
            const zip = data.zipcode != '' ? data.zipcode : 0;

            if (!data.isvalidSession) {
              this.notifier.notify('error', this.translateOrgSpecific.transform('Reconnectsessionexpired'));
              this.getAppointmentList();
            } else if (data.userSwitchedError) {
              this.notifier.notify('error', this.translateOrgSpecific.transform('ClientSwitchederror'));
            } else if (data.userBusy) {
              this.notifier.notify('error', this.translateOrgSpecific.transform('UserBusyError'));
            } else {
              this.patientService.getReconnectToAppointmentByClinician(element.patientId, element.appointmentId, sessionId, sid).subscribe((info: any) => {
                if (info) {
                  if (this.is_case_mgmt) {
                    this.router.navigate(['/clinicianvideo/casemanagement/show', sessionId, 0, sid, 0, element.patientId, zip, county, name, element.appointmentId]);
                  } else {
                    this.router.navigate(['/clinicianvideo/show', sessionId, 0, sid, 0, element.patientId, zip, county, name, element.appointmentId]);
                  }
                } else {
                  this.notifier.notify('error', this.translateOrgSpecific.transform('ClientNotReadyMsg'));
                }
              });
            }
          }
        });

      }
    });
  }

  getCancelledAppointmentList() {
    this.appointmentService.getCancelledAppointments().subscribe(
      (data: any) => {
        this.cancelledapptList = data;
        this.cancelledapptList.length == 0 ? this.noCancelAppointment = true : this.noCancelAppointment = false;
      }
    );
  }
  getPastAppointmentList() {
    this.appointmentService.getPastAppointmentList().subscribe(
      (data: any) => {
        this.pastApptList = data;
        this.pastApptList.length == 0 ? this.noPastAppointment = true : this.noPastAppointment = false;
      }
    );
  }
  public connect(element) {
    this.userService.appointmentId = element.appointmentId;
    this.appointmentService.GetAppoinmentCanceledOrNot(element.appointmentId).subscribe((data: any) => {
      if (data.switchedError) {
        this.notifier.notify('error', this.translateOrgSpecific.transform('ClientSwitchederror'));
      } else if (data.status) {
        this.notifier.notify('error', this.translateOrgSpecific.transform('AppoinmentConnectCaseManagerErrorMessage'));

      } else if (data.userBusy) {
        this.notifier.notify('error', this.translateOrgSpecific.transform('UserBusyError'));
      } else {
        this.patientService.connectPatient(element).subscribe((info: any) => {
          if (info.status) {
            this.userService.getUserLicenceNumberandName().subscribe((Licencedata) => {
              if (Licencedata) {
                const name = Licencedata.firstName + ' ' + Licencedata.lastName;
                if (this.is_case_mgmt) {
                  this.router.navigate(['/clinicianvideo/casemanagement/show', info.sessionId, 0, 0, 0, element.patientId, 0, 0, name, element.appointmentId]);

                } else {
                  this.router.navigate(['/clinicianvideo/show', info.sessionId, 0, 0, 0, element.patientId, 0, 0, name, element.appointmentId]);
                }
              }
            });
          } else {
            this.notifier.notify('error', this.translateOrgSpecific.transform('ClientNotReadyMsg'));
          }
        });

      }
    });
  }
  public formatAppointmentDate(dt: string) {
    return new Date(dt);
  }

  public editAppointment(element) {
    this.router.navigate(['/app/appointment/info', element.appointmentId]);
  }

  delete() {
    this.appointmentService.cancelAppointment(this.itemTobeDeleted).subscribe(
      (data: any) => {
        this.getAppointmentList();
        this.notifier.notify('success', this.translateOrgSpecific.transform('AppointmentCancelledMsg'));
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
  addAppoinment() {
    this.scroll_hidden = true;
    if (this.is_case_mgmt) {
      this.modalOption.backdrop = 'static';
      this.modalOption.keyboard = false;
      this.modalOption.size = 'lg';
      $('#appt-csmg').css('overflow', 'hidden');
      const dialogRef = this.modalService.open(CasemanagerCasePopupComponent, this.modalOption);
      dialogRef.componentInstance.data = { appointmentId: 0, caseIds: '' };
      dialogRef.result.then((result) => {
        this.scroll_hidden = false;

      });
    } else {
      this.router.navigate(['/app/appointment']);
    }
  }

  onClick(tabname) {
    if (tabname == Constants.Past) {
      this.getPastAppointmentList();
    } else if (tabname == Constants.Scheduled) {
      this.getAppointmentList();
    } else if (tabname == Constants.Cancelled) {
      this.getCancelledAppointmentList();
    }
  }

  // Check if the currenttime  beteween appointment starttime and  appointment endtime
  checkAppointmentTime(item: any) {
    const userApptStartTime: Date = new Date(StringUtil.replaceAll(item.appointmentDt + ' ' + item.startTime, '-', '/'));
    const userApptEndTime: Date = new Date(StringUtil.replaceAll(item.appointmentDt + ' ' + item.endTime, '-', '/'));
    // convert everything to milisecond and compare.
    if (new Date().getTime() + 1800000 >= userApptStartTime.getTime() && new Date().getTime() < userApptEndTime.getTime()) {
      return true;
    } else {
      return false;
    }
  }
  redirectToProfile(patientId) {
    window.open('/clinicianvideo/participantprofile/' + patientId);
  }
}
