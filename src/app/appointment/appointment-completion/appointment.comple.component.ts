import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../appointment.service';
import { ActivatedRoute, Router } from '@angular/router';
import { StringUtil } from 'src/app/common/utils/string.util';

@Component({
    selector: 'app-appt-completion',
    templateUrl: './app-completion.component.html'
})
export class AppointmentCompletionComponent implements OnInit {
    private appointmentId: number = 0;
    public notes: string;
    public appt: any = {};
    constructor(private appointmentServie: AppointmentService
        , private route: ActivatedRoute
        , private router: Router) { }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.appointmentId = params['id'];
                this.appointmentServie.getAppointment(this.appointmentId).subscribe((appt: any) => {
                    if (appt) {
                        this.appt = appt;
                        this.appt.apptTime = new Date(StringUtil.replaceAll(appt.appointmentDt + ' ' + appt.startTime, '-', '/'));
                    }
                })
            }
        });
    }

    public complete() {
        let appt: any = {};
        appt.appointmentId = this.appointmentId;
        appt.notes = this.notes;
        this.appointmentServie.completeAppointment(appt).subscribe(() => {
            //this.router.navigate(['/app/dashboard']);
            window.location.replace('/app');
        })
    }

    public cancel() {
        //this.router.navigate(['/app/dashboard']);
        window.location.replace('/app');
    }
}
