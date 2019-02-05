import { Component, OnInit, } from '@angular/core';
import { Router } from '@angular/router';
import { NotifierService } from "angular-notifier";
import { OrgAppointmentService } from '../org-appointment.service';
import { animate, state, style, transition, trigger } from '@angular/animations';


@Component({
    selector: 'app-org-appointment-list',
    templateUrl: './org-appointment-list.component.html',
    styleUrls: ['./org-appointment-list.component.scss'],
    animations: [
        trigger('detailExpand', [
            state('collapsed', style({ height: '0px', minHeight: '0', visibility: 'hidden' })),
            state('expanded', style({ height: '*', visibility: 'visible' })),
            transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
        ]),
    ],
})
export class OrgAppointmentListComponent implements OnInit {

    displayedColumns: string[] = ['AppointmentTypeName', 'AppointmentTypeId'];
    orgAppointmentList: any[] = [];
    orgAppointmentDetailList: any[] = [];
    appointmentTypeId: string;

    isExpansionDetailRow = (i: number, row: Object) => row.hasOwnProperty('detailRow');
    expandedElement: any;

    constructor(private apptService: OrgAppointmentService
        , private router: Router) {

    }
    ngOnInit() {
        this.getOrgAppointmentList();
    }
    getOrgAppointmentList() {
        this.apptService.getOrgAppointmentList().subscribe(
            (data: any) => {
                this.orgAppointmentList = data;
                console.log(this.orgAppointmentList);
                this.getAppointmentDetails();
            }
        )
    }

    getAppointmentDetails() {
        for (let appointmentType of this.orgAppointmentList) {
            console.log(appointmentType);
            this.apptService.getOrgAppointmentDetails(appointmentType.appointmentTypeId).subscribe(
                (data: any) => {
                    this.orgAppointmentDetailList.push(data);
                }
            );
        }
        console.log(this.orgAppointmentDetailList);
    }

    editOrgAppointment(element: any) {
        this.router.navigate(['/app/appointmenttype/info', element.appointmentTypeId]);
    }
    saveOrgAppointment() {
        this.router.navigate(['/app/appointmenttype']);
    }

    generateElementId(apptId: string) {
        return 'A' + apptId;
    }
}