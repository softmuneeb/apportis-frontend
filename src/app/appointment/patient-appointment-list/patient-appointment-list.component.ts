import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/user/user.service';
import { Appointment } from '../appointment';
import { AppointmentService } from '../appointment.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { StringUtil } from 'src/app/common/utils/string.util';
import { VideoLoaderService } from 'src/app/video/video.loader.service';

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
    this.userService.appointmentId = element.appointmentId;
    this.apportisHubService.sendMessage('Checkin', element.appointmentId);
    this.router.navigate(['/video/show']);
    //this.videoLoaderService.connect('', this.userService.CurrentUser.firstName, element.appointmentId);
  }

  //Check if the user is 30 minute or less from their appointment time
  checkAppointmentTime(item: any) {
    let userApptTime: Date = new Date(StringUtil.replaceAll(item.appointmentDt + ' ' + item.startTime, '-', '/'));
    //convert everything to milisecond and compare.
    if (new Date().getTime() + 1800000 >= userApptTime.getTime())
      return true;
    else
      return false;
  }

  public getDateValue(dt, time) {
    return StringUtil.replaceAll(dt, '-', '/') + ' ' + time;
  }
}