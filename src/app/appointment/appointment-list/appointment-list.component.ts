import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { AppointmentInfo } from 'src/app/schedule/AppointmentInfo';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';
import { AppointmentService } from '../appointment.service';
import { TwilioService } from 'src/app/video/twilio/services/twilio.service';
import { VideoLoaderService } from 'src/app/video/video.loader.service';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {

  public displayedColumns: string[] = ['appointmentDt', 'patientName', 'startTime', 'endTime', 'isPatientCheckedIn', 'appointmentId'];
  public apptList: any[];


  constructor(private appointmentService: AppointmentService,
    private router: Router
    , private userService: UserService
    , private videoLoaderService: VideoLoaderService
  ) {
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

  public connect(element) {
    this.videoLoaderService.appointmentId = element.appointmentId;
    this.videoLoaderService.connect('', this.userService.CurrentUser.firstName);
  }
  public formatAppointmentDate(dt: string) {
    return new Date(dt);
  }

  public editAppointment(element) {
    this.router.navigate(['/app/appointment/info', element.appointmentId]);
  }

}
