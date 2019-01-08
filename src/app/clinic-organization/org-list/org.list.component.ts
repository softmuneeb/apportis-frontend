import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrgService } from '../org.service';

@Component({
    selector: 'app-org-list',
    templateUrl: './org-list.component.html',
    styleUrls: ['./org-list.component.scss']
})
export class OrgListComponent implements OnInit {
    displayedColumns: string[] = ['ClinicalOrgName', 'SelectOrganization', 'ClinicalOrgId'];
    orgList: any[] = [];

    constructor(private orgService: OrgService, private router: Router) { }

    ngOnInit(): void {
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
