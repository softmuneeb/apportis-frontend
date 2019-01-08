import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrgService } from '../org.service';

@Component({
    selector: 'app-org-list',
    templateUrl: './org-list.component.html',
    styleUrls: ['./org-list.component.scss']
})
export class OrgListComponent implements OnInit {
    displayedColumns: string[] = ['ClinicalOrgName', 'SelectOrganization','ClinicalOrgId'];
    orgList: any[] = [];

    constructor(private orgService: OrgService, private router: Router) { }

    ngOnInit(): void {
        this.getOrganizationList();
    }

    getOrganizationList() {
        this.orgService.getOrganizationList().subscribe(
            (data: any) => {
                console.log(data);
                this.orgList = data;
            }
        )
    }

}
