import { Component, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { OrgAppointmentService } from "../org-appointment.service";
import { TableDataSource, ValidatorService } from 'angular4-material-table';
import { AppointmentValidatorService } from "../appointment-validator.service";
import { AppointmentSlot } from './AppointmentSlot';
import { AppointmentInfo } from "../appointment.info";
import { NotifierService } from "angular-notifier";

@Component({
    selector: 'app-org-appointment',
    providers: [
        { provide: ValidatorService, useClass: AppointmentValidatorService }
    ],
    templateUrl: './org-appointment.component.html',
    styleUrls: ['./org-appointment.component.scss']
})
export class OrgAppointmentComponent implements OnInit {

    apptTypeName: string;
    isPageLoad: boolean = true;
    apptId: number;

    displayedColumns = ['slotSize', 'billingcode', 'appointmentTypeId'];
    dataSource: TableDataSource<any>;
    appSlotSizes: AppointmentSlot[] = [];

    apptInfo = new AppointmentInfo();

    constructor(private route: ActivatedRoute
        , private apptService: OrgAppointmentService
        , private router: Router
        , private apptValidator: ValidatorService
        , private notifier: NotifierService) {

    }

    ngOnInit() {
        this.apptId = 0;
        this.route.params.subscribe(params => {
            if (params['apptId']) {
                this.apptId = params['apptId'];
                this.apptService.getOrgAppointmentDetails(this.apptId).subscribe(
                    (data: any) => {
                        this.apptTypeName = data.appointmentTypeName;
                        this.appSlotSizes = data.slotSizes;
                        this.dataSource = new TableDataSource<any>(this.appSlotSizes, AppointmentSlot, this.apptValidator);
                        this.dataSource.datasourceSubject.subscribe(appSlotSize => {
                            this.appSlotSizes = appSlotSize;
                        });
                        console.log(data);
                    }
                );
            }
            else {
                this.dataSource = new TableDataSource<any>(this.appSlotSizes, AppointmentSlot, this.apptValidator);
                this.dataSource.datasourceSubject.subscribe(appSlotSize => {
                    this.appSlotSizes = appSlotSize;
                });
            }

        })

    }
    saveOrgAppointment() {
        this.apptInfo.AppointmentTypeId = this.apptId;
        this.apptInfo.AppointmentTypeName = this.apptTypeName;
        this.apptInfo.SlotSizes = this.appSlotSizes;
        if (this.appSlotSizes.length == 0) {
            this.notifier.getConfig().behaviour.autoHide = false;
            this.notifier.notify('error', 'Please Add Appointment Slots!');
        }
        else {
            this.isPageLoad = false;
            this.apptService.saveOrgAppointment(this.apptInfo).subscribe(
                (data: HttpResponse<any>) => {
                    this.apptService.orgApptLoad = true;
                    setTimeout(() => {
                        this.notifier.getConfig().behaviour.autoHide = 5000;
                        this.notifier.notify('success', 'Your information has been saved!');
                    });
                    this.router.navigate(['/app/appointmenttype/list']);
                }
            );
        }
    }
    onChange() {
        this.apptTypeName = this.apptTypeName.trim();
    }
    onCancel() {
        this.router.navigate(['/app/appointmenttype/list']);
    }
}
