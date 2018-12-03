import { Component, OnInit, ChangeDetectionStrategy, ViewChild, TemplateRef } from '@angular/core';
import { CalendarEvent, CalendarEventAction, CalendarEventTimesChangedEvent, CalendarView } from 'angular-calendar';
import { Colors } from 'src/utils/Colors';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { startOfDay, endOfDay, isSameMonth, isSameDay } from 'date-fns';
import { Subject } from 'rxjs';
import { Title } from '@angular/platform-browser';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { UserService } from '../services/user.service';
import { UserInfo } from '../models/UserInfo';
import { AppointmentInfo } from '../models/AppointmentInfo';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-calendar-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.css']
})
export class CalendarViewComponent implements OnInit {

  userInfo: UserInfo = new UserInfo();
  apptInfo: AppointmentInfo = new AppointmentInfo();

  time = {hour: 13, minute: 30};
  meridian = true;

  expanded = false;

  appointmentForm: FormGroup;
  appointmentInfo: AppointmentInfo = new AppointmentInfo();

  constructor(private userService: UserService, private fb: FormBuilder) { 
    this.userInfo = userService.CurrentUser;
  }

  ngOnInit() {
    this.appointmentForm = this.fb.group({
      'title' : new FormControl(this.apptInfo.appointment_title, Validators.required),
      'date' : new FormControl(this.clickedDate, Validators.required),
      'time' : new FormControl(this.apptInfo.appointment_start_time, Validators.required),
    });
  }

  onCreate() {
    debugger
    this.appointmentInfo.appointment_title = this.appointmentForm.value.title;
    this.appointmentInfo.appointment_date = this.clickedDate;
    this.appointmentInfo.appointment_start_time = this.appointmentForm.value.time;
    this.appointmentInfo.appointment_end_time = this.appointmentForm.value.time;
    this.appointmentInfo.clinician_id = 1;
    this.appointmentInfo.patient_id = 1;

    this.userService.scheduleAppoinment(this.appointmentInfo).subscribe((data: HttpResponse<any>) => {

    }, ((err: HttpErrorResponse) => {
    })
    )
  }
  
  onUpdateSuccess(arg0: any): any {
    throw new Error("Method not implemented.");
  }














  view: string = 'month';

  viewDate: Date = new Date();

  clickedDate: Date;

  refresh: Subject<any> = new Subject();

  events: CalendarEvent[] = [];
  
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
}
