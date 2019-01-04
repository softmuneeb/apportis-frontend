import { Injectable } from '@angular/core';
import { Appointment } from './appointment';

@Injectable()
export class AppointmentService {

    private _appointment: Appointment;
    get AppointmentInfo(): Appointment {
      return this._appointment;
    }
    set AppointmentInfo(appointment: Appointment) {
      this._appointment = appointment;
    }
}