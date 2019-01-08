import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { OrgService } from '../org.service';
import { NotifierService } from "angular-notifier";

@Component({
    selector: 'app-org-list',
    templateUrl: './org-list.component.html',
    styleUrls: ['./org-list.component.scss']
})
export class OrgListComponent implements OnInit {
    displayedColumns: string[] = ['ClinicalOrgName', 'SelectOrganization', 'ClinicalOrgId'];
    orgList: any[] = [];

    constructor(private orgService: OrgService, private router: Router, private notifier: NotifierService) { }

    ngOnInit(): void {
        if (this.orgService.orgListLoad) {
            setTimeout(() => {
                this.notifier.notify('success', 'Your information has been saved!');
                this.orgService.orgListLoad = false;
            } );
       
        }
        //this.notifier.notify('success', 'Your information has been saved!');
        this.getOrganizationList();
    }

    getOrganizationList() {
        this.orgService.getOrganizationList().subscribe(
            (data: any) => {
                this.orgList = data;
            }
        )
    }
    editOrganization(element: any) {
        //this.orgService.orgId = element.clinicalOrgId;
        this.router.navigate(['/app/organization/info', element.clinicalOrgId]);
    }
    saveOrganization() {
        // this.orgService.orgId = 0;
        this.router.navigate(['/app/organization']);
    }

}
