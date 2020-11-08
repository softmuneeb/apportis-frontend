import { Component, Input, OnInit } from '@angular/core';
import { AppointmentService } from '../appointment.service';
import { ActivatedRoute, Router } from '@angular/router';
import { StringUtil } from 'src/app/common/utils/string.util';
import { PatientService } from 'src/app/patient/patient.service';
import { DatePipe } from '@angular/common';
import { UserService } from 'src/app/user/user.service';
import { Constants } from 'src/app/app.constants';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
    selector: 'app-appt-completion',
    templateUrl: './app-completion.component.html'
})
export class AppointmentCompletionComponent implements OnInit {
    // private appointmentId: number = 0;
    // private s_id: number = 0;
    public notes: string;
    public appt: any = {};
    public sessionDetails: any = [];
    @Input() public appointmentId;
    @Input() public s_id: any;

    constructor(
        private appointmentServie: AppointmentService,
        private route: ActivatedRoute,
        public activeModal: NgbActiveModal,
        private modalService: NgbModal,
        private router: Router,
        private patientservice: PatientService,
        private userService: UserService,
        private datepipe: DatePipe
    ) { }

    ngOnInit(): void {

        if (this.s_id != undefined && this.s_id != 0) {
            this.sessionDuration();

        }
        if (this.appointmentId > 0) {
            this.appointmentServie.getAppointment(this.appointmentId).subscribe((appt: any) => {
                if (appt) {
                    this.appt = appt;
                    this.appt.apptTime = new Date(StringUtil.replaceAll(appt.appointmentDt + ' ' + appt.startTime, '-', '/'));
                }
            })
        }



    }

    sessionDuration() {
        var date = this.datepipe.transform(new Date(), 'yyyy-MM-ddTHH:mm');
        var appointmentId = this.userService.appointmentId;
        this.patientservice.getSessionDurationDetails(this.s_id, date, appointmentId).subscribe((info: any) => {
            var tempstarttime = new Date(info.startTime).toLocaleString("en-US")
            info.startTime = new Date(tempstarttime + ' UTC');
            var tempendtime = new Date(info.endTime).toLocaleString("en-US")
            info.endTime = new Date(tempendtime + ' UTC');
            this.sessionDetails = info;
        });
    }

    public complete() {
        let appt: any = {};
        appt.appointmentId = this.appointmentId;
        appt.notes = this.notes;
        this.appointmentServie.completeAppointment(appt).subscribe(() => {
            this.closeModal();
            window.location.replace('/app/dashboard/clinician');
        })
    }
      //closePopup
    closeModal() {
    this.activeModal.close();
  }


}
