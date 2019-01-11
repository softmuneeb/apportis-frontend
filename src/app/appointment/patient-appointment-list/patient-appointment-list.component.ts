import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/user/user.service';
import { Appointment } from '../appointment';
import { AppointmentService } from '../appointment.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';

@Component({
  selector: 'app-patient-appointment-list',
  templateUrl: './patient-appointment-list.component.html',
  styleUrls: ['./patient-appointment-list.component.css']
})
export class PatientAppointmentListComponent implements OnInit {

  displayedColumns: string[] = ['appointmentDt', 'clinicianName', 'checkIn'];
  public apptList;

  constructor(private userService: UserService
    , private appointmentService: AppointmentService
    , private router: Router
    , private apportisHubService: ApportisHubService) { }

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

  public connect(element: any) {
    this.apportisHubService.sendMessage('Checkin', element.appointmentId);
  }

  //Check if the user is 30 minute or less from their appointment time
  checkAppointmentTime(userAppointmentTime: string) {
    return true;
    var currentTime = new Date();
    var userApptTime = new Date(Date.parse(userAppointmentTime.substring(0, userAppointmentTime.length - 2)));

    //convert everything to milisecond and compare.
    if (currentTime.getTime() >= userApptTime.getTime() - 1800000
      && currentTime.getTime() <= userApptTime.getTime()) {
      return true;
    }
    else {
      return false;
    }
  }
}
