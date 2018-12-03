import { Timestamp } from "rxjs/internal/operators/timestamp";
import { Time } from "@angular/common";

export class AppointmentInfo {
    appointment_id: number;
    appointment_title: string;
    patient_id: number;
    clinician_id: number;
    appointment_date: Date;
    appointment_start_time: Time;
    appointment_end_time: Time;
}