import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrgService } from '../org.service';
import { UserService } from '../../user/user.service';
import { NotifierService } from "angular-notifier";
import { ThemeService } from 'src/app/theme/theme.service';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Title } from '@angular/platform-browser';

@Component({
    selector: 'app-org-list',
    templateUrl: './org-list.component.html',
    styleUrls: ['./org-list.component.scss']
})
export class OrgListComponent implements OnInit {
    orgList: any[] = [];
    deleteConfirm: boolean = false;
    clinicalOrgId: any;
    activeinacvtiveFlag: boolean = false;
    IsactiveAlert: boolean = false;
    public currentpage: any;
    searchText: any;
    activeInactiveOrgname:string;

    constructor(private userService: UserService, private orgService: OrgService, private router: Router, private titleService: Title
        , private notifier: NotifierService, private themService: ThemeService, private translateOrgSpecific: TranslateOrgSpecificPipe) { }

    ngOnInit(): void {
        //set title
        this.titleService.setTitle(this.translateOrgSpecific.transform("Organizations") + " | "+this.translateOrgSpecific.transform("PageTitle"));

        if (this.orgService.orgListLoad) {
            setTimeout(() => {
                this.notifier.getConfig().behaviour.autoHide = 5000;
                this.notifier.notify('success', this.translateOrgSpecific.transform("YourInformationHasBeenSaved"));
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

    editOrganization(clinicalOrgId: any) {
        this.router.navigate(["/app/organization/info", clinicalOrgId]);
    }

    saveOrganization() {
        this.router.navigate(['/app/organization']);
    }

    switchOrganization(clinicalOrgId: any) {
        this.userService.switchOrganization(clinicalOrgId).subscribe(
            (data: any) => {
                this.userService.setAuthToken(data['token']);
                if (data['theme'] != null && data['theme'] != "") {
                    //set current theme
                    this.themService.currentTheme.next(data['theme'])
                }
                else {
                    //set current theme
                    this.themService.currentTheme.next(Constants.Default)
                }
                window.location.replace('/app');
            },
            (err: any) => {

                this.notifier.notify('error', this.translateOrgSpecific.transform("FailedToSwitchOrganization"));
            }
        );
    }

    markAsInactive() {
        this.orgService.markOrgActiveOrInactive(this.clinicalOrgId, this.activeinacvtiveFlag).subscribe((data: any) => {
            if (data) {
                this.deleteConfirm = false;
                this.notifier.notify('success', this.translateOrgSpecific.transform("YourInformationHasBeenSaved"));
                this.getOrganizationList();
            }
        }
        )
    }

    confirmActive(orgDetails, flag) {
        this.IsactiveAlert = flag;
        this.deleteConfirm = true;
        this.clinicalOrgId = orgDetails.clinicalOrgId;
        this.activeInactiveOrgname="("+orgDetails.clinicalOrgName+")";
        this.activeinacvtiveFlag = flag;
    }
    
    cancelDelete() {
        this.deleteConfirm = false;
    }
}
