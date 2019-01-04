import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../appointment.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-appintment-confirm',
    templateUrl: './appintment-confirm.component.html'
})
export class AppointmentConfirmationComponent implements OnInit {

    public patientName;
    public appointmentDate = new Date();

    constructor(private appointmentService: AppointmentService
        , private router: Router) { }

    ngOnInit(): void {
        if (!this.appointmentService.AppointmentInfo)
            this.router.navigate(['app/appointment']);
        else {
            this.patientName = this.appointmentService.AppointmentInfo.patientName;
        }
    }

    public confirm() {
        this.router.navigate(['app/appointment/list']);
    }
}


