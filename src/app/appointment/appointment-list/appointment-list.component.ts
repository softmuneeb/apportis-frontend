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

  displayedColumns: string[] = ['apptTime', 'patientName', 'appointmentId'];
  public apptList: any[] = [
    { patientName: 'John Doe', apptTime: '04-02-2018 10:30 AM', appointmentId: 1 },
    { patientName: 'Sarah woods', apptTime: '04-03-2018 11:00 AM', appointmentId: 2 },
    { patientName: 'James Andrews', apptTime: '09-02-2018 12:00 PM', appointmentId: 3 },
    { patientName: 'Louis Philippe', apptTime: '04-12-2018 12:30 PM', appointmentId: 4 }
  ];;

  //apptList: AppointmentInfo[];

  constructor(private userService: UserService, private router: Router) {
    
   }

  ngOnInit() {
    //this.getAppointmentList();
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
