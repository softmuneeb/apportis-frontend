import { Component, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import { OrgService } from "../org.service";
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { NotifierService } from "angular-notifier";

@Component({
    selector: 'app-organization',
    templateUrl: './organization.component.html',
    styleUrls: ['./organization.component.scss']
})
export class OrganizationComponent implements OnInit {

    clinicOrgName: string;
    isPageLoad: boolean = true;

    orgId: number;

    constructor(private route: ActivatedRoute, private orgService: OrgService, private router: Router,  private notifier: NotifierService) {
      
     }

    ngOnInit() {
        this.orgId = 0;
        this.route.params.subscribe(params => {
            if (params['orgId']) {
                this.orgId = params['orgId'];
                this.orgService.getOrganizationDetails(this.orgId).subscribe(
                    (data: any) => {
                        this.clinicOrgName = data.clinicalOrgName;
                    }
                );
            }
        })

    }

    onOrgSave() {
        this.isPageLoad = false;
        if (this.clinicOrgName) {
            this.orgService.saveOrganization(this.clinicOrgName, this.orgId).subscribe((data: HttpResponse<any>) => {
      
                this.notifier.notify('success', 'Your information has been saved!');
                //this.router.navigate(['/app/organization/list']);
            },
                ((err: HttpErrorResponse) => {

                })
            )
        }
    }

    onCancel() {
        this.router.navigate(['/app/organization/list']);
    }
}