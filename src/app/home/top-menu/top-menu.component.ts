import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { UserInfo } from 'src/app/user/UserInfo';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common/role';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { Router } from '@angular/router';
import { OrgService } from 'src/app/clinic-organization/org.service';
import { environment } from 'src/environments/environment';
import { NotifierService } from "angular-notifier";

@Component({
  selector: 'app-top-menu',
  templateUrl: './top-menu.component.html',
  styleUrls: ['./top-menu.component.css']
})
export class TopMenuComponent implements OnInit {

  userInfo: UserInfo = new UserInfo();
  username: string;
  role: string;
  public isOrgSwitched: boolean = false;
  public isReadyForEmergency: boolean = false;
  public showHelp: boolean = false;

  @Output() toggleSidebar: EventEmitter<any> = new EventEmitter<any>();
  @Output() userInfoLoaded: EventEmitter<any> = new EventEmitter<any>();
  profileImageUrl: any;
  orgLogoImageUrl: string;

  constructor(private userService: UserService
    , private apportisService: ApportisHubService
    , private router: Router
    , private orgService: OrgService,
    private notifier: NotifierService) { }

  ngOnInit() {

    this.userService.getUserInfo().subscribe((info: any) => {
      this.username = info.firstName + ' ' + info.lastName;

      this.role = info.roles[0];
      this.profileImageUrl = info.profileImageUrl;
      this.userService.CurrentUser = info;

      this.isOrgSwitched = this.userService.CurrentUser.isOrgSwitched;
      this.userInfoLoaded.emit(info);

    });

    this.apportisService.iniitializeHub();
    this.getOrganizationLogo();
  }

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  public helpNowConfirm() {
    this.showHelp = false;
    this.router.navigate(['/app/video/show'])
  }

  public emergencyChanged() {
    if (this.isReadyForEmergency) {
      this.apportisService.connection.on('helpNowRequested', (id: any) => {
        if (!this.showHelp) {
          this.showHelp = true;
        }
      });
    }
    else {
      this.apportisService.connection.off('helpNowRequested');
    }
  }

  helpNow() {
    navigator.geolocation.getCurrentPosition(this.sendHelpNow.bind(this));
  }

  private sendHelpNow(position) {
    let info: any = {};
    info.latitude = position.coords.latitude;
    info.longitude = position.coords.longitude;
    this.apportisService.sendMessage('HelpNow', info);
    //this.router.navigate(['/app/video/show'])
  }

  checkLogIn() {
    if (localStorage.getItem("username") != null) {
      this.username = localStorage.getItem("username");
      return true;
    }
    return false;
  }

  signOut() {
    this.userService.CurrentUser = null;
    localStorage.clear();
  }
  switchToSysAdmin() {
    //this.orgService.orgId = element.clinicalOrgId;
    // debugger;
    this.userService.switchToSysAdmin().subscribe(
      (data: any) => {
        //this.userService.IsOrgSwitched = true;
        //this.userService.CurrentUser.roles[0] = Role.OrgAdmin;

        this.userService.setAuthToken(data['token']);
        //this.router.navigateByUrl('/app');
        window.location.replace('/app');
      },
      (err: any) => {
        this.notifier.getConfig().behaviour.autoHide = false;
        this.notifier.notify('error', 'Failed to exit Organization!');
       // window.alert("Failed to exit Organization!");
      }
    );

    return false;
  }

  getOrganizationLogo() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        if (data.orgLogoUrl != null && data.orgLogoUrl != undefined && data.orgLogoUrl != '') {
          this.orgLogoImageUrl = data.orgLogoUrl;
        }
        else {
          //setting this as a default image for now. We will need to replace University_Hospital with a generic placeholder image if the organization doesn't have a logo.
          this.orgLogoImageUrl = '../../assets/logo.png'
        }
      }
    )
  }

}
