import { Timestamp } from "rxjs/internal/operators/timestamp";
import { Time } from "@angular/common";

export class AppointmentInfo {
    appointment_id: number;
    appointment_title: string;
    patient_id: number;
    clinician_id: number;
    appointment_datetime_start: Date;
    appointment_datetime_end: Date;
}