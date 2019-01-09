import { Component, OnInit } from '@angular/core';
import { AppointmentInfo } from 'src/app/schedule/AppointmentInfo';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-appt-list',
  templateUrl: './patient-appt-list.component.html',
  styleUrls: ['./patient-appt-list.component.css']
})
export class PatientApptListComponent implements OnInit {

  displayedColumns: string[] = ['apptTime', 'clinicianName', 'appointmentId'];
  public apptList: any[] = [
    { patientName: 'Joe Dohn', apptTime: '04-02-2018 10:30 AM', appointmentId: 1 },
    { patientName: 'Soods Warah', apptTime: '04-03-2018 11:00 AM', appointmentId: 2 },
    { patientName: 'Jandrews Ames', apptTime: '09-02-2018 12:00 PM', appointmentId: 3 },
    { patientName: 'Lilippe Phuios', apptTime: '04-12-2018 12:30 PM', appointmentId: 4 }
  ];;

  //apptList: AppointmentInfo[];

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit() {
    //this.getAppointmentList();
  }

  getAppointmentList() {
    // this.userService.getAppointment().subscribe(
    //   (data: any) => {
    //     this.apptList = data;
    //   }
    // )
  }

  public connect(element: any) {
    alert(element.appointmentId)
  }
}
