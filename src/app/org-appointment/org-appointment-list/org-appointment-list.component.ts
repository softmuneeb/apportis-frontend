import { Component, OnInit, } from '@angular/core';
import { Router } from '@angular/router';
import { NotifierService } from "angular-notifier";
import { OrgAppointmentService } from '../org-appointment.service';

@Component({
    selector: 'app-org-appointment-list',
    templateUrl: './org-appointment-list.component.html',
    styleUrls: ['./org-appointment-list.component.scss']
})
export class OrgAppointmentListComponent implements OnInit {

    displayedColumns: string[] = ['AppointmentTypeName', 'AppointmentTypeId'];
    orgAppointmentList: any[] = [];

    constructor(private apptService: OrgAppointmentService, private router: Router, private notifier: NotifierService) {

    }
    ngOnInit() {
        if (this.apptService.orgApptLoad) {
            setTimeout(() => {
                this.notifier.notify('success', 'Your information has been saved!');
                this.apptService.orgApptLoad = false;
            } );
       
        }
        this.getOrgAppointmentList();
    }
    getOrgAppointmentList() {
        this.apptService.getOrgAppointmentList().subscribe(
            (data: any) => {
                this.orgAppointmentList = data;
            }
        )
    }
    
    editOrgAppointment(element: any) {
         this.router.navigate(['/app/appointmenttype/info', element.appointmentTypeId]);
    }
    saveOrgAppointment() {
        this.router.navigate(['/app/appointmenttype']);
    }
}