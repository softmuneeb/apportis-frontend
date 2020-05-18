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
  public cancelledapptList: any[];
  public noCancelAppointment: boolean;

  @ViewChild('msgbox') msgbox: MsgBoxComponent;


  constructor(private appointmentService: AppointmentService,
    private router: Router
    , private userService: UserService
    , private apportisHubService: ApportisHubService,
    private patientService:PatientService,
    private notifier: NotifierService) { }



  ngOnInit() {
    this.getAppointmentList();
    this.getCancelledAppointmentList();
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
  public connect(element) {
    this.userService.appointmentId = element.appointmentId;

    this.patientService.connectPatient(element).subscribe((info: any) => {

      this.apportisHubService.connection.on('clinicianCheckedIn', (data: any) => {
        this.apportisHubService.connection.off('clinicianCheckedIn');
        this.router.navigate(['/clinicianvideo/show', info.sessionId, 0, 0, 0, element.patientId, 0, 0]);
    
      });
        
       });
  }

  getLocation(position){

  }
  public formatAppointmentDate(dt: string) {
    return new Date(dt);
  }

  public editAppointment(element) {
    this.router.navigate(['/app/appointment/info', element.appointmentId]);
  }

  // public cancelAppointment(element) {

  //   this.msgbox.confirm("Do you want to Cancel this Appointment !!", "Confirm Cancel",
  //     () => {
  //       this.appointmentService.cancelAppointment(element).subscribe(() => {
  //         //this.router.navigate(['/app/dashboard']);
  //         this.getAppointmentList();
  //         this.getCancelledAppointmentList();
  //       })
  //     }
  //   )

  // }
  delete() {
    this.appointmentService.cancelAppointment( this.itemTobeDeleted).subscribe(
      (data: any) => {
        this.getAppointmentList();
        this.getCancelledAppointmentList();
        this.notifier.notify('success', 'Resource information has been deleted')
        this.deleteConfirm = false;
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
