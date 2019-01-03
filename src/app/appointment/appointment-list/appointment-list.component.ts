import { Component, OnInit } from '@angular/core';
import { AppointmentInfo } from 'src/app/schedule/AppointmentInfo';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {

  displayedColumns: string[] = ['apptTime', 'clinicianName', 'clinicName', 'action'];
  public apptList: any[] = [
    // { name: 'John Doe', apptTime: '10:30 AM', timeIn: '10:20 AM', appointmentId: 1 },
    // { name: 'Sarah woods', apptTime: '11:00 AM', timeIn: '10:40 AM', appointmentId: 2 },
    // { name: 'James Andrews', apptTime: '12:00 PM', timeIn: '11:50 AM', appointmentId: 3 },
    // { name: 'Louis Philippe', apptTime: '12:30 PM', timeIn: '12:20 PM', appointmentId: 4 }
  ];;

  //apptList: AppointmentInfo[];

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit() {
    this.getAppointmentList();
  }

  getAppointmentList() {
    this.userService.getAppointment().subscribe(
      (data: any) => {
        this.apptList = data;
      }
    )
  }

  public connect(element: any) {
    alert(element.appointmentId)
  }
}
