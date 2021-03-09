import { Component, OnInit, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { AppointmentService } from '../appointment.service';
import { Router } from '@angular/router';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { NotifierService } from 'angular-notifier';
import { Role } from 'src/app/common';

@Component({
    selector: 'app-appt-confirmation-popup',
    templateUrl: './app-confirmation-popup.component.html',
    styleUrls: ['app-confirmation-popup.component.css']

})
export class AppointmentConfirmationPopupComponent implements OnInit {

    public patientName: string;
    public appointmentDate: Date;
    public description: string;
    public is_client_appoinment: boolean = false;
    public is_admin: boolean = false;
    public clinicName: string;
    public clinicianName: string;
    constructor(private appointmentService: AppointmentService, private router: Router,
        @Inject(MAT_DIALOG_DATA) public data: any
        , public dialogRef: MatDialogRef<AppointmentConfirmationPopupComponent>
        , private translateOrgSpecific: TranslateOrgSpecificPipe
        , private notifier: NotifierService
    ) { }
    ngOnInit() {
        this.is_client_appoinment = this.data.source;
        this.is_admin = this.data.isAdmin;
        this.clinicName = this.data.clinicName;
        this.clinicianName = this.data.clinicianName;
        if (!this.appointmentService.AppointmentInfo)
            this.router.navigate(['app/appointment']);
        else {

            this.patientName = this.appointmentService.AppointmentInfo.patientName;
            let date = new Date(this.appointmentService.AppointmentInfo.date);
            this.appointmentDate = new Date(date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate() + ' ' + this.appointmentService.AppointmentInfo.startTime)
        }
    }
    public closePopup() {
        this.dialogRef.close('close');
    }
    public confirm() {
debugger;
        let appt: any = {};
        appt.description = this.description;
        appt.slotId = this.appointmentService.AppointmentInfo.slotSizeId;
        appt.patientId = this.appointmentService.AppointmentInfo.patientId;
        appt.startTime = this.appointmentService.AppointmentInfo.startTime;
        appt.endTime = this.appointmentService.AppointmentInfo.endTime;
        appt.appointmentId = this.appointmentService.AppointmentInfo.appointmentId;
        appt.clinicId = this.appointmentService.AppointmentInfo.clinicId;
        appt.clinicianId = this.appointmentService.AppointmentInfo.clinicianId;
        appt.isVirtual = this.appointmentService.AppointmentInfo.isvirtual;
        let date = this.appointmentService.AppointmentInfo.date;
        appt.appointmentDt = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate();
        appt.caseIdList = this.data.caseIdList;
        let today = new Date();
        today.setMinutes(today.getMinutes() + 10);
        if(this.appointmentDate < today){
          this.notifier.notify('error', this.translateOrgSpecific.transform("SelectedTimeSlotError"));
          this.dialogRef.close('exists');
        }
        else{
            if ((this.translateOrgSpecific.transform(this.appointmentService.AppointmentInfo.role) == this.translateOrgSpecific.transform(Constants.Clinician))||(this.translateOrgSpecific.transform(this.appointmentService.AppointmentInfo.role)==Role.SocialWorker)) {
                this.appointmentService.createAppointment(appt).subscribe((data: any) => {
                    if (data && data.status == "exists") {
                        this.notifier.notify('error', this.translateOrgSpecific.transform("SelectedTimeSlotError"));
                        this.dialogRef.close('exists');
                    }
                    else {
                        this.notifier.notify('success', this.translateOrgSpecific.transform("AppointmentSavedSuccess"));
                        this.dialogRef.close('success')
                        this.router.navigate(['app/appointment/list']);
                    }
                })
            }
            else if (this.appointmentService.AppointmentInfo.role == Constants.Patient || this.appointmentService.AppointmentInfo.role == Constants.Participants) {
                this.appointmentService.createAppointment(appt).subscribe((data: any) => {
                    if (data && data.status == "exists") {
                        this.notifier.notify('error', this.translateOrgSpecific.transform("SelectedTimeSlotError"));
                        this.dialogRef.close('exists');
                    }
                    else {
                        this.notifier.notify('success', this.translateOrgSpecific.transform("AppointmentSavedSuccess"));
                        this.dialogRef.close('success')
                        this.router.navigate(['app/appointment/patientlist']);
                    }
                })
            }

            else if (this.appointmentService.AppointmentInfo.role == Constants.Cliadmin) {
                this.appointmentService.createAppointment(appt).subscribe((data: any) => {
                    if (data && data.status == "exists") {
                        this.notifier.notify('error', this.translateOrgSpecific.transform("SelectedTimeSlotError"));
                        this.dialogRef.close('exists');
                    }
                    else {
                        this.notifier.notify('success', this.translateOrgSpecific.transform("AppointmentSavedSuccess"));
                        this.dialogRef.close('success')
                        this.router.navigate(['app/appointment/clinicadminlist']);
                    }
                })
            }    
        }
    }
}