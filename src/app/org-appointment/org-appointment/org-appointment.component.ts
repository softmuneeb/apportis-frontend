import { Component, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { OrgAppointmentService } from "../org-appointment.service";
import { TableDataSource, ValidatorService } from 'angular4-material-table';
import { AppointmentValidatorService } from "../appointment-validator.service";
import { AppointmentSlot } from './AppointmentSlot';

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

    displayedColumns = ['slotSize', 'billingcode', 'actionsColumn'];
    dataSource: TableDataSource<any>;
    appSlotSizes: any[];

    

    constructor(private route: ActivatedRoute, private apptService: OrgAppointmentService, private router: Router, private apptValidator: ValidatorService) {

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
                        this.dataSource.datasourceSubject.subscribe(appSlotSizes => {console.log(appSlotSizes)});
                    }
                );
            }
        })

    }
    saveOrgAppointment() {
        console.log(this.appSlotSizes);
    }
    onCancel() {

    }



}
