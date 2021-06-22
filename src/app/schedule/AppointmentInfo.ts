import { Time } from '@angular/common';

export class AppointmentInfo {
    appointment_id: number;
    appointment_title: string;
    patient_id: number;
    clinician_id: number;
    appointment_start_time: Date;
    appointment_start_date: Date;
    appointment_end_time: Date;
    appointment_end_date: Date;
}
