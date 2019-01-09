import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/user/user.service';

@Component({
  selector: 'app-patient-appointment-list',
  templateUrl: './patient-appointment-list.component.html',
  styleUrls: ['./patient-appointment-list.component.css']
})
export class PatientAppointmentListComponent implements OnInit {

  displayedColumns: string[] = ['apptTime', 'clinicianName', 'checkIn', 'appointmentId'];
  public apptList: any[] = [
    { clinicianName: 'Joe Donh', apptTime: '01-09-2019 04:30 PM', appointmentId: 1 },
    { clinicianName: 'Sood Warahs', apptTime: '01-09-2019 02:40 PM', appointmentId: 2 },
    { clinicianName: 'Jandrews Anes', apptTime: '09-02-2018 12:00 PM', appointmentId: 3 },
    { clinicianName: 'Lilippe Phouis', apptTime: '04-12-2018 12:30 PM', appointmentId: 4 }
  ];


  constructor(private userService: UserService, private router: Router) { }

  ngOnInit() {
    this.getAppointmentList();
  }

  getAppointmentList() {
    this.userService.getAppointment().subscribe(
      (data: any) => {
        debugger;
        this.apptList = data;
      }
    )
  }

  public connect(element: any) {
    alert(element.appointmentId)
  }

  //Check if the user is 30 minute or less from their appointment time
  checkAppointmentTime(userAppointmentTime: string) {
    var currentTime = new Date();
    var userApptTime = new Date(Date.parse(userAppointmentTime));
    
    //convert everything to milisecond and compare.
    if ( currentTime.getTime() >= userApptTime.getTime() - 1800000
           && currentTime.getTime() <= userApptTime.getTime()) {
      return true;
    }
    else {
      return false;
    }
  }
}
