import { Component, OnInit } from '@angular/core';
import { AppointmentInfo } from 'src/app/schedule/AppointmentInfo';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';
import { AppointmentService } from '../appointment.service';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {

  public displayedColumns: string[] = ['appointmentDt', 'patientName', 'startTime', 'endTime', 'isPatientCheckedIn', 'appointmentId'];
  public apptList: any[];

  constructor(private appointmentService: AppointmentService, private router: Router) {

  }

  ngOnInit() {
    this.getAppointmentList();
  }

  getAppointmentList() {
    this.appointmentService.getAppointments().subscribe(
      (data: any) => {
        this.apptList = data;
      }
    )
  }

  public formatAppointmentDate(dt: string) {
    return new Date(dt);
  }

  public connect(element: any) {
    alert(element.appointmentId)
  }

  public editAppointment(element) {
    this.router.navigate(['/app/appointment/info',element.appointmentId]);
  }
  
}
