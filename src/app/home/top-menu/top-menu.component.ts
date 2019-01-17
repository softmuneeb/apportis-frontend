import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { UserInfo } from 'src/app/user/UserInfo';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common/role';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { Router } from '@angular/router';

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

  constructor(private userService: UserService
    , private apportisService: ApportisHubService
    , private router: Router) { }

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
        this.showHelp = true;
      });
    }
    else {
      this.apportisService.connection.off('helpNowRequested');
    }
  }

  helpNow() {
    this.apportisService.sendMessage('HelpNow');
    this.router.navigate(['/app/video/show'])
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
        window.alert("Failed to exit Organization!");
      }
    );

    return false;
  }

}
