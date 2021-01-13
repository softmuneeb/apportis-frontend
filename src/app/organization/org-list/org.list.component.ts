import { Component, OnInit, Input } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { OrgService } from '../org.service';
import { UserService } from '../../user/user.service';
import { NotifierService } from "angular-notifier";
import { ThemeService } from 'src/app/theme/theme.service';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
@Component({
    selector: 'app-org-list',
    templateUrl: './org-list.component.html',
    styleUrls: ['./org-list.component.scss']
})
export class OrgListComponent implements OnInit {
    orgList: any[] = [];
    deleteConfirm: boolean = false;
    clinicalOrgId: any;
    activeinacvtiveFlag:boolean=false;
    IsactiveAlert:boolean=false;
    public currentpage: any;
    searchText: any;
    
    constructor(private userService: UserService, private orgService: OrgService, private router: Router
        , private notifier: NotifierService, private themService: ThemeService, private translateOrgSpecific: TranslateOrgSpecificPipe) { }

    ngOnInit(): void {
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
        this.router.navigate(["/app/organization/info",clinicalOrgId]);
        //this.orgService.orgId = element.clinicalOrgId;
        // this.router.navigate(['/app/organization/info', element.clinicalOrgId]);
    }
    saveOrganization() {
        // this.orgService.orgId = 0;
        this.router.navigate(['/app/organization']);
    }

    switchOrganization(clinicalOrgId: any) {
        //this.orgService.orgId = element.clinicalOrgId;
        this.userService.switchOrganization(clinicalOrgId).subscribe(
            (data: any) => {
                //this.userService.IsOrgSwitched = true;
                //this.userService.CurrentUser.roles[0] = Role.OrgAdmin;

                this.userService.setAuthToken(data['token']);
                if (data['theme'] != null && data['theme'] != "") {
                    //set current theme
                    this.themService.currentTheme.next(data['theme'])
                }
                else {
                    //set current theme
                    this.themService.currentTheme.next(Constants.Default)
                }
                //this.router.navigateByUrl('/app');
                window.location.replace('/app');
            },
            (err: any) => {
                // window.alert("Failed to switch Organization!");
                
                this.notifier.notify('error', this.translateOrgSpecific.transform("FailedToSwitchOrganization"));
            }
        );
    }

    markAsInactive(){
        this.orgService.markOrgActiveOrInactive(this.clinicalOrgId,this.activeinacvtiveFlag).subscribe((data: any) => {
                if(data){
                    this.deleteConfirm = false;

                    this.notifier.notify('success', this.translateOrgSpecific.transform("YourInformationHasBeenSaved"));
                    this.getOrganizationList();
                }
            }
        )
    }

    confirmActive(clinicalOrgId,flag) {
        this.IsactiveAlert=flag;
        this.deleteConfirm = true;
        this.clinicalOrgId = clinicalOrgId;
        this.activeinacvtiveFlag=flag;
      }
      cancelDelete() {
        this.deleteConfirm = false;
      }
}
