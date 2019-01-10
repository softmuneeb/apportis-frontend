import { Component, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { OrgAppointmentService } from "../org-appointment.service";

@Component({
    selector: 'app-org-appointment',
    templateUrl: './org-appointment.component.html',
    styleUrls: ['./org-appointment.component.scss']
})
export class OrgAppointmentComponent implements OnInit {

    apptTypeName: string;
    apptSlotList:any = [];
    isPageLoad: boolean = true;
    apptId: number;

    displayedColumns = ['SlotSize', 'Billingcode','AppointmentTypeSlotId', 'actionsColumn'];

    constructor(private route: ActivatedRoute, private apptService: OrgAppointmentService, private router: Router) {

    }

    ngOnInit() {
        this.apptId = 0;
        this.route.params.subscribe(params => {
            if (params['apptId']) {
                this.apptId = params['apptId'];
                this.apptService.getOrgAppointmentDetails(this.apptId).subscribe(
                    (data: any) => {
                        this.apptTypeName = data.appointmentTypeName;
                        this.apptSlotList = data.slotSizes;
                    }
                );
            }
        })

    }

}
