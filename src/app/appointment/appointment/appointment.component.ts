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
  public patientId: number;
  public selectedDate = new Date();
  public schedules: any[] = [];
  public appointmentTypes: any[];
  public typeId: number;
  public slots: any[];
  public slotSize: number;

  constructor(private appointmentService: AppointmentService
    , private router: Router) { }

  ngOnInit() {
    this.loadPatients();
    this.loadAppointmentTypes();
  }

  private loadPatients() {
    this.appointmentService.getPatients().subscribe((patients: any) => {
      this.patients = patients;
    })
  }

  private loadAppointmentTypes() {
    this.appointmentService.getAppointmentTypes().subscribe((types: any) => {
      this.appointmentTypes = types;
    })
  }

  public typeChanged(obj: any) {
    let _the =this;
    let types = this.appointmentTypes.filter(function (item) {
      return item.typeId == _the.typeId;
    });

    if (types.length > 0) {
      this.slots = types[0].slotSizes;
    }

  }
  private loadSchedules() {
    if (this.slotSize > 0 && this.selectedDate) {
      let sDate = this.selectedDate.getFullYear() + '-' + (this.selectedDate.getMonth() + 1) + '-' + this.selectedDate.getDate();
      this.appointmentService.getAppointmentSlots(sDate, this.slotSize).subscribe((info: any) => {
        this.schedules = info.slots;
      })
    }
  }
  public dateSelected(date: Date) {
    this.selectedDate = date;
    this.loadSchedules();
  }

  public slotChanged(slot) {
    this.loadSchedules();
  }

  public bookNow(schedule) {
    let _the = this;
    if (_the.patientId && this.selectedDate) {
      this.appointmentService.AppointmentInfo = <Appointment>{};
      let patients = this.patients.filter(function (item) {
        return item.apportisUserId == _the.patientId;
      });

      this.appointmentService.AppointmentInfo.patientName = patients[0].displayName;
      this.appointmentService.AppointmentInfo.date = this.selectedDate;
      this.appointmentService.AppointmentInfo.startTime = schedule.startTime;
      this.appointmentService.AppointmentInfo.endTime = schedule.endTime;
      this.appointmentService.AppointmentInfo.patientId = _the.patientId;
      this.appointmentService.AppointmentInfo.typeId = _the.typeId;

      this.router.navigate(['app/appointment/confirm']);
    }
  }

}
