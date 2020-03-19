import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { AppointmentInfo } from 'src/app/schedule/AppointmentInfo';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';
import { AppointmentService } from '../appointment.service';
import { ApportisHubService } from '../../apportis.hub.service';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {

  public displayedColumns: string[] = ['appointmentDt', 'patientName', 'startTime', 'endTime', 'isPatientCheckedIn', 'appointmentId'];
  public apptList: any[];
  public noAvailAppointment: boolean;


  constructor(private appointmentService: AppointmentService,
    private router: Router
    , private userService: UserService
    , private apportisHubService: ApportisHubService
  ) {
  }

  ngOnInit() {
    this.getAppointmentList();
  }

  getAppointmentList() {
    this.appointmentService.getAppointments().subscribe(
      (data: any) => {
        this.apptList = data;
        this.apptList.length == 0 ? this.noAvailAppointment = true : this.noAvailAppointment = false;
      }
    )
  }

  public connect(element) {
    debugger;
    this.userService.appointmentId = element.appointmentId;
    this.userService.getSessionId().subscribe((info: any) => {
      if (info) {
        this.router.navigate(['/clinicianvideo/show', info.sessionId]);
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

}
