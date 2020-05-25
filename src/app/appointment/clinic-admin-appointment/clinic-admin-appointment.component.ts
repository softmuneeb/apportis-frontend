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
  selector: 'app-clinic-admin-appointment',
  templateUrl: './clinic-admin-appointment.component.html',
  styleUrls: ['./clinic-admin-appointment.component.css']
})
export class ClinicAdminAppointmentComponent implements OnInit {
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
        console.log(this.apptList)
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

  public editAppointment(element) {
    this.router.navigate(['/app/appointment/info', element.appointmentId]);
  }

  delete() {
    this.appointmentService.cancelAppointment( this.itemTobeDeleted).subscribe(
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
