import { Component, OnInit, Input } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { OrgService } from '../org.service';
import { UserService } from '../../user/user.service';
import { NotifierService } from "angular-notifier";
import { Role } from 'src/app/common/role';
import { ThemeService } from 'src/app/theme/theme.service';
import { Constants } from 'src/app/app.constants';

@Component({
    selector: 'app-org-list',
    templateUrl: './org-list.component.html',
    styleUrls: ['./org-list.component.scss']
})
export class OrgListComponent implements OnInit {
    displayedColumns: string[] = ['ClinicalOrgName', 'SelectOrganization', 'ClinicalOrgId'];
    orgList: any[] = [];

    constructor(private userService: UserService, private orgService: OrgService, private router: Router
        , private notifier: NotifierService, private themService: ThemeService) { }

    ngOnInit(): void {
        if (this.orgService.orgListLoad) {
            setTimeout(() => {
                this.notifier.getConfig().behaviour.autoHide = 5000;
                this.notifier.notify('success', 'Your information has been saved!');
                this.orgService.orgListLoad = false;
            });
        }
        //set default theme for system admin
        this.themService.setActiveThem(Constants.Default);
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
        let params: NavigationExtras = {
            queryParams: {
                "": element.clinicalOrgId,
            }
        }
        this.router.navigate(["/app/organization/info"], params);
        //this.orgService.orgId = element.clinicalOrgId;
        // this.router.navigate(['/app/organization/info', element.clinicalOrgId]);
    }
    saveOrganization() {
        // this.orgService.orgId = 0;
        this.router.navigate(['/app/organization']);
    }

    switchOrganization(element: any) {
        //this.orgService.orgId = element.clinicalOrgId;
        this.userService.switchOrganization(element.clinicalOrgId).subscribe(
            (data: any) => {
                //this.userService.IsOrgSwitched = true;
                //this.userService.CurrentUser.roles[0] = Role.OrgAdmin;

                this.userService.setAuthToken(data['token']);
                if (data['theme'] != null && data['theme'] != "") {
                    //set current theme
                    this.themService.currentTheme.next(data['theme'])
                  }
                  else{
                    //set current theme
                    this.themService.currentTheme.next(Constants.Default)
                  }
                //this.router.navigateByUrl('/app');
                window.location.replace('/app');
            },
            (err: any) => {
                // window.alert("Failed to switch Organization!");
                this.notifier.getConfig().behaviour.autoHide = false;
                this.notifier.notify('error', 'Failed to switch Organization!');
            }
        );

    }

}
