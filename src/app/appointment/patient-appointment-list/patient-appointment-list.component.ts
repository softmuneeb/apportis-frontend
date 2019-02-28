import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/user/user.service';
import { Appointment } from '../appointment';
import { AppointmentService } from '../appointment.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { StringUtil } from 'src/app/common/utils/string.util';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-patient-appointment-list',
  templateUrl: './patient-appointment-list.component.html',
  styleUrls: ['./patient-appointment-list.component.css']
})
export class PatientAppointmentListComponent implements OnInit {

  displayedColumns: string[] = ['appointmentDt', 'clinicianName', 'checkIn'];
  public apptList;
  public noAvailAppointment: boolean;

  constructor(private userService: UserService
    , private appointmentService: AppointmentService
    , private router: Router
    , private notifier: NotifierService) { }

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

  public connect(element: any) {
    this.userService.appointmentId = element.appointmentId;

    this.appointmentService.checkIn(element.appointmentId).subscribe((info: any) => {
      if (info) {
        this.router.navigate(['/app/video/show', info.sessionId]);
      }
      else {
        this.notifier.getConfig().behaviour.autoHide = false;
        this.notifier.notify("error", "Clinician is not ready yet. Please try again after sometime.")
      }
    })
    // this.apportisHubService.sendMessage('Checkin', element.appointmentId);

  }

  //Check if the user is 30 minute or less from their appointment time
  checkAppointmentTime(item: any) {
    debugger;
    let userApptStartTime: Date = new Date(StringUtil.replaceAll(item.appointmentDt + ' ' + item.startTime, '-', '/'));
    let userApptEndTime: Date = new Date(StringUtil.replaceAll(item.appointmentDt + ' ' + item.endTime, '-', '/'));
    //convert everything to milisecond and compare.

    if (new Date().getTime() + 1800000 >= userApptStartTime.getTime() && new Date().getTime() < userApptEndTime.getTime())
      return true;
    else
      return false;

  }

  public getDateValue(dt, time) {
    return StringUtil.replaceAll(dt, '-', '/') + ' ' + time;
  }
}