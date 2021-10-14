import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';
import { AppointmentService } from '../appointment.service';
import { ApportisHubService } from '../../apportis.hub.service';
import { MsgBoxComponent } from 'src/app/common/msg-box';
import { NotifierService } from 'angular-notifier';
import { PatientService } from 'src/app/patient/patient.service';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { interval, Observable, Subscription } from 'rxjs';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-clinic-admin-appointment',
  templateUrl: './clinic-admin-appointment.component.html',
  styleUrls: ['./clinic-admin-appointment.component.css']
})
export class ClinicAdminAppointmentComponent implements OnInit {
  deleteConfirm = false;
  itemTobeDeleted: any;
  public displayedColumns: string[] = ['appointmentDt', 'patientName', 'startTime', 'endTime', 'isPatientCheckedIn', 'appointmentId', 'appointmentdl'];
  public apptList: any[] = [];
  public noAvailAppointment: boolean;
  public cancelledapptList: any[] = [];
  public noCancelAppointment: boolean;
  public pastApptList: any[] = [];
  public noPastAppointment: boolean;
  public is_case_mgmt = false;
  is_UniversityorSchoolOrg = false;
  private appointmentListUpdate: Subscription;
  public currentpage: any;
  public past_CurrentPage: any;
  public cancel_CurrentPage: any;
  @ViewChild('msgbox') msgbox: MsgBoxComponent;
  constructor(private appointmentService: AppointmentService
    , private router: Router
    , private userService: UserService
    , private apportisHubService: ApportisHubService
    , private patientService: PatientService
    , private notifier: NotifierService
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private titleService: Title) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.translateOrgSpecific.transform('Appointments') + ' |  '
      + this.translateOrgSpecific.transform('PageTitle'));
    this.getAppointmentList();
    this.isCaseManagementOrgansation();
    this.appointmentListUpdate = interval(30000).subscribe(
      (val) => {
        // hide laoding spinner
        this.userService.isSpinnerHide.next(true);
        this.getAppointmentList();

      }
    );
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

  public editAppointment(element) {
    this.router.navigate(['/app/appointment/info', element.appointmentId]);
  }

  delete() {
    this.appointmentService.cancelAppointment(this.itemTobeDeleted).subscribe(
      (data: any) => {
        this.getAppointmentList();
        this.notifier.notify('success', this.translateOrgSpecific.transform('AppointmentCancelledMsg '));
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
  onClick(tabname) {
    if (tabname == Constants.Past) {
      this.getPastAppointmentList();
    } else if (tabname == Constants.Scheduled) {
      this.getAppointmentList();
    } else if (tabname == Constants.Cancelled) {
      this.getCancelledAppointmentList();
    }
  }
}
