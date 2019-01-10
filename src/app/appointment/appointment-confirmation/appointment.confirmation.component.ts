import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../appointment.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-appintment-confirm',
    templateUrl: './appintment-confirm.component.html'
})
export class AppointmentConfirmationComponent implements OnInit {

    public patientName: string;
    public appointmentDate: Date;
    public description: string;

    constructor(private appointmentService: AppointmentService
        , private router: Router) { }

    ngOnInit(): void {
        if (!this.appointmentService.AppointmentInfo)
            this.router.navigate(['app/appointment']);
        else {
            this.patientName = this.appointmentService.AppointmentInfo.patientName;
            let date = this.appointmentService.AppointmentInfo.date;
            this.appointmentDate = new Date(date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate() + ' ' + this.appointmentService.AppointmentInfo.startTime)
        }
    }

    public confirm() {
        let appt: any = {};
        appt.description = this.description;
        appt.slotId = this.appointmentService.AppointmentInfo.slotSizeId;
        appt.patientId = this.appointmentService.AppointmentInfo.patientId;
        appt.startTime = this.appointmentService.AppointmentInfo.startTime;
        appt.endTime = this.appointmentService.AppointmentInfo.endTime;
        appt.appointmentId = this.appointmentService.AppointmentInfo.appointmentId;
        let date = this.appointmentService.AppointmentInfo.date;
        appt.appointmentDt = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate();

        this.appointmentService.createAppointment(appt).subscribe(() => {
            this.router.navigate(['app/appointment/list']);
        })

    }
}


