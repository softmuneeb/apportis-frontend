import { Component, OnInit, ChangeDetectionStrategy, ViewChild, TemplateRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CalendarEvent, CalendarEventAction, CalendarEventTimesChangedEvent, CalendarView } from 'angular-calendar';
import { Colors } from 'src/utils/Colors'; 
import { Subject } from 'rxjs';
import { Title } from '@angular/platform-browser';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { UserInfo } from 'src/app/user/UserInfo';
import { AppointmentInfo } from 'src/app/schedule/AppointmentInfo';
import { UserService } from 'src/app/user/user.service';

@Component({
  selector: 'app-calendar-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.css']
})
export class ApportisCalendarViewComponent implements OnInit {

  userInfo: UserInfo = new UserInfo();
  appointmentForm: FormGroup;
  appointmentInfo: AppointmentInfo = new AppointmentInfo();

  time = { hour: 13, minute: 30 };
  meridian = true;

  expanded = false;

  availableSlots = [
    {
      start_time: 10,
      end_time: 11,
    },
    {
      start_time: 11,
      end_time: 12,
    },
    {
      start_time: 13,
      end_time: 14,
    }
  ];
  
  view: string = 'month';

  viewDate: Date = new Date();

  clickedDate: Date;

  refresh: Subject<any> = new Subject();

  events: CalendarEvent[] = [];

  constructor(private userService: UserService, private fb: FormBuilder, private datePipe: DatePipe) {
  }

  ngOnInit() {
    // if (this.userService.CurrentUser == null) {
    //   this.userService.getUserInfo().subscribe(
    //     (data: any) =>
    //     {
    //       this.userInfo = data;
    //       this.getUserAppointment();
    //     },
    //   )
    // }
    // else {
    //   this.userInfo = this.userService.CurrentUser;
    //   this.getUserAppointment();
    // }
    // this.appointmentForm = this.fb.group({
    //   'title': new FormControl(this.appointmentInfo.appointment_title, Validators.required),
    //   'date': new FormControl(this.clickedDate, Validators.required),
    // }); 
  }

  onCreate() {
    debugger;
    this.appointmentInfo.appointment_title = this.appointmentForm.value.title;
    this.appointmentInfo.appointment_start_date = this.clickedDate;
    this.appointmentInfo.appointment_end_date = this.clickedDate;
    this.appointmentInfo.appointment_start_time = this.clickedDate;
    this.appointmentInfo.appointment_end_time = this.clickedDate;
    this.appointmentInfo.clinician_id = 1;
    this.appointmentInfo.patient_id = this.userInfo.apportis_user_id;

    this.userService.scheduleAppoinment(this.appointmentInfo).subscribe((data: HttpResponse<any>) => {
      this.events.push(
        {
          title: this.appointmentInfo.appointment_title,
          start: this.appointmentInfo.appointment_start_time,
          end: this.appointmentInfo.appointment_end_time,
          color: Colors.red,
        }
      );
      window.alert("Appointment is created! Cheers!");
      this.refresh.next();
      this.onToggle();
    }
    )
    
  }

  onUpdateSuccess(arg0: any): any {
    throw new Error("Method not implemented.");
  }

  getUserAppointment() {
    this.userService.getAppointment(this.userInfo).subscribe((data: HttpResponse<any>) => {
      for (let event in data['appt']) {
        debugger;
        this.events.push(
          {
            title: data['appt'][event]['appointment_title'],
            start: new Date (data['appt'][event]['appointment_start_date']),
            end: new Date(data['appt'][event]['appointment_end_date']),
            color: Colors.red,
          }
        )
      }
      this.refresh.next();
    });
  }
  
  onDayClick() {

    this.events.push({
      title: 'New event',
      start: this.clickedDate,
      end: this.clickedDate,
      color: Colors.red,
    });

    this.refresh.next();
  }

  onToggle() {
    this.expanded == false ? this.expanded = true : this.expanded = false;
  }

  refreshPage() {
    this.refresh.next();
  }

}