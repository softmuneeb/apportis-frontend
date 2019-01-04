import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../appointment.service';
import { Appointment } from '../appointment';
import { Router } from '@angular/router';

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {

  public patients: any[];
  public patientId;
  public selectedDate = new Date();
  public schedules: any[];
  constructor(private appointmentService: AppointmentService
    , private router: Router) { }

  ngOnInit() {

    this.loadPatients();
    this.loadSchedules();
  }

  private loadPatients() {
    this.patients = [];
    this.patients.push({ 'patientName': 'John Xavier', 'patientId': 'adsasd' });
    this.patients.push({ 'patientName': 'David Lear', 'patientId': 'adsasd' });
  }

  private loadSchedules() {
    this.schedules = [];
    this.schedules.push({ 'startTime': '08:00 AM', 'endTime': '08:30 AM' });
    this.schedules.push({ 'startTime': '08:30 AM', 'endTime': '09:00 AM', 'isBooked': true });
    this.schedules.push({ 'startTime': '09:00 AM', 'endTime': '09:30 AM' });
    this.schedules.push({ 'startTime': '09:30 AM', 'endTime': '10:00 AM' });
    this.schedules.push({ 'startTime': '10:00 AM', 'endTime': '10:30 AM', 'isBooked': true });
    this.schedules.push({ 'startTime': '10:30 AM', 'endTime': '11:00 AM' });
    this.schedules.push({ 'startTime': '11:00 AM', 'endTime': '11:30 AM' });
    this.schedules.push({ 'startTime': '11:30 AM', 'endTime': '12:00 PM' });
  }
  public dateSelected(date) {
    this.selectedDate = date;
  }

  public bookNow(schedule) {
    let _the = this;
    if (_the.patientId && this.selectedDate) {
      this.appointmentService.AppointmentInfo = <Appointment>{};
      let patients = this.patients.filter(function (item) {
        return item.patientId == _the.patientId;
      });

      this.appointmentService.AppointmentInfo.patientName = patients[0].patientName;
      this.appointmentService.AppointmentInfo.date = this.selectedDate;
      this.appointmentService.AppointmentInfo.startTime = schedule.startTime;
      this.appointmentService.AppointmentInfo.endTime = schedule.endTime;

      this.router.navigate(['app/appointment/confirm']);
    }
  }
}
