import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { AppointmentInfo } from 'src/app/schedule/AppointmentInfo';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';
import { AppointmentService } from '../appointment.service';
import { ApportisHubService } from '../../apportis.hub.service';
import { MsgBoxComponent } from 'src/app/common/msg-box';
import { ok } from 'assert';
import { NotifierService } from 'angular-notifier';
import { PatientService } from 'src/app/patient/patient.service';
import { Constants } from 'src/app/app.constants';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;
  public displayedColumns: string[] = ['appointmentDt', 'patientName', 'startTime', 'endTime', 'isPatientCheckedIn', 'appointmentId', 'appointmentdl'];
  public apptList: any[];
  public noAvailAppointment: boolean;
  public pastApptList: any[] = [];
  public noPastAppointment: boolean;
  public cancelledapptList: any[];
  public noCancelAppointment: boolean;
  ClientLabel: string = Constants.Client;

  @ViewChild('msgbox') msgbox: MsgBoxComponent;


  constructor(private appointmentService: AppointmentService,
    private router: Router
    , private userService: UserService
    , private apportisHubService: ApportisHubService,
    private patientService: PatientService,
    private notifier: NotifierService) { }



  ngOnInit() {
    this.getAppointmentList();
    this.getCancelledAppointmentList();
    this.getOrgisCAAorNot();
    this.getPastAppointmentList();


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
  getAppointmentList() {
    this.appointmentService.getAppointments().subscribe(
      (data: any) => {
        this.apptList = data;
        this.apptList.length == 0 ? this.noAvailAppointment = true : this.noAvailAppointment = false;
      }
    )
  }
  getCancelledAppointmentList() {
    this.appointmentService.getCancelledAppointments().subscribe(
      (data: any) => {
        this.cancelledapptList = data;
        this.cancelledapptList.length == 0 ? this.noCancelAppointment = true : this.noCancelAppointment = false;
      }
    )
  }
  getPastAppointmentList(){
    this.appointmentService.getPastAppointmentList().subscribe(
      (data: any) => {
        this.pastApptList = data;
        this.pastApptList.length == 0 ? this.noPastAppointment = true : this.noPastAppointment = false;
      }
    )
  }
  public connect(element) {
    this.userService.appointmentId = element.appointmentId;

    this.patientService.connectPatient(element).subscribe((info: any) => {
      if (info.status) {
        this.userService.getUserLicenceNumberandName(0).subscribe((data) => {
          if (data) {
            const name = data.firstName + " " + data.lastName;
            this.router.navigate(['/clinicianvideo/show', info.sessionId, 0, 0, 0, element.patientId, 0, 0, name]);
          }
        });
      }
      else {
        console.log(info.appointmentId);
        this.notifier.notify("error", this.ClientLabel + " is not ready yet. Please try again after sometime.")
      }
    });

    //this.apportisHubService.sendMessage('Checkin', element.appointmentId);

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
        this.notifier.notify('success', 'Appointment information has been cancelled')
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

}
