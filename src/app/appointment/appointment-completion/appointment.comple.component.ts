import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../appointment.service';
import { ActivatedRoute, Router } from '@angular/router';
import { StringUtil } from 'src/app/common/utils/string.util';
import { PatientService } from 'src/app/patient/patient.service';
import { DatePipe } from '@angular/common';
import { UserService } from 'src/app/user/user.service';
import { Constants } from 'src/app/app.constants';
@Component({
    selector: 'app-appt-completion',
    templateUrl: './app-completion.component.html'
})
export class AppointmentCompletionComponent implements OnInit {
    private appointmentId: number = 0;
    private s_id: number = 0;
    public notes: string;
    public appt: any = {};
    public sessionDetails: any = [];
    ClientLabel:string = Constants.Client;

    constructor(private appointmentServie: AppointmentService
        , private route: ActivatedRoute
        , private router: Router, private patientservice: PatientService,    private userService: UserService,

          private datepipe:DatePipe) { }

    ngOnInit(): void {
        this.route.params.subscribe(params => {

            if (params['id']) {
                this.appointmentId = params['id'];
                if (params['s_id'] != 'undefined' && params['s_id'] != 0) {
                    this.s_id = params['s_id'];
                    this.sessionDuration();
                }
                this.appointmentServie.getAppointment(this.appointmentId).subscribe((appt: any) => {
                    if (appt) {
                        this.appt = appt;
                        this.appt.apptTime = new Date(StringUtil.replaceAll(appt.appointmentDt + ' ' + appt.startTime, '-', '/'));
                    }
                })
            }
        });
        this.getOrgisCAAorNot();



    }
  
    public getOrgisCAAorNot() {
  
      if (this.userService.CurrentUser) {
  
        if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
          this.ClientLabel = Constants.Participants;
        }
      }
      else {
        let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
          if (this.userService.CurrentUser) {
            if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
              this.ClientLabel = Constants.Participants;
  
            }
            userLoaded.unsubscribe();
          }
        })
      }
    }
    sessionDuration() {
        var date=this.datepipe.transform(new Date(), 'yyyy-MM-ddTHH:mm');
        var appointmentId = this.userService.appointmentId;
        this.patientservice.getSessionDurationDetails(this.s_id,date,appointmentId).subscribe((info: any) => {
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
            //this.router.navigate(['/app/dashboard']);
            window.location.replace('/app/dashboard');
            //this.router.navigate(['/app']);
        })
    }

    public cancel() {
        //this.router.navigate(['/app/dashboard']);
        window.location.replace('/app/dashboard');
        //this.router.navigate(['/app']);
    }
}
