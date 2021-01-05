import { Component, OnInit, } from '@angular/core';
import { Router } from '@angular/router';
import { NotifierService } from "angular-notifier";
import { OrgAppointmentService } from '../org-appointment.service';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { UserService } from 'src/app/user/user.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';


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
    delete_content_name:string;
    public currentpage: any;
    isExpansionDetailRow = (i: number, row: Object) => row.hasOwnProperty('detailRow');
    expandedElement: any;
    //Check and item for delete
    deleteConfirm: boolean = false;
    itemTobeDeleted: any;
    is_clinic_admin: boolean = false;
    constructor(private apptService: OrgAppointmentService
        , private router: Router, private notifier: NotifierService
        , private userService: UserService
        , private translateOrgSpecific: TranslateOrgSpecificPipe) {

    }
    ngOnInit() {

        this.userService.getUserInfo().subscribe(
            (info: any) => {
                if (info.roles[0] == "Clinic Admin") {
                    this.is_clinic_admin = true
                }
                this.getOrgAppointmentList();
            });
    }
    getOrgAppointmentList() {
        this.orgAppointmentList = [];
        this.apptService.getOrgAppointmentListWithSlots().subscribe(
            (data: any) => {
                this.orgAppointmentList = data;
            }
        )
    }

    // getAppointmentDetails() {
    //     this.orgAppointmentDetailList=[];
    //     for (let appointmentType of this.orgAppointmentList) {
    //         this.apptService.getOrgAppointmentDetails(appointmentType.appointmentTypeId).subscribe(
    //             (data: any) => {
    //                 this.orgAppointmentDetailList.push(data);
    //             }
    //         );
    //     }
    // }

    editOrgAppointment(element: any) {
        this.router.navigate(['/app/appointmenttype/info', element.appointmentTypeId]);
    }
    delete() {
        this.apptService.deleteAppointmentType(this.itemTobeDeleted).subscribe(
            (data: any) => {
                if (data.status == "exists") {
                    this.notifier.notify('error', this.translateOrgSpecific.transform("YouCannotDeleteThisAppointmentType"));
                    this.deleteConfirm = false;
                } else {
                    this.getOrgAppointmentList();
                    this.notifier.notify('success', this.translateOrgSpecific.transform("AppointmentTypeInfoDeletedMsg"));
                    this.deleteConfirm = false;
                }
            }
        )
    }

    confirmDelete(element: any) {
        this.delete_content_name="("+element.appointmentTypeName+") ?";
        this.deleteConfirm = true;
        this.itemTobeDeleted = element.appointmentTypeId;
    }
    cancelDelete() {
        this.deleteConfirm = false;
    }
    saveOrgAppointment() {
        this.router.navigate(['/app/appointmenttype']);
    }

    generateElementId(apptId: string) {
        return 'A' + apptId;
    }
}