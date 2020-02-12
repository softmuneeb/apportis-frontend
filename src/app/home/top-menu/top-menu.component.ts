import { Component, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';
import { UserInfo } from 'src/app/user/UserInfo';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common/role';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { Router } from '@angular/router';
import { OrgService } from 'src/app/organization/org.service';
import { environment } from 'src/environments/environment';
import { PatientService } from 'src/app/patient/patient.service';
import { NotifierService } from 'angular-notifier';
import { MsgBoxComponent } from 'src/app/common/msg-box';
import { Session } from '@opentok/client';
import { ThemeService } from 'src/app/theme/theme.service';

@Component({
  selector: 'app-top-menu',
  templateUrl: './top-menu.component.html',
  styleUrls: ['./top-menu.component.css'],
  providers: [PatientService]
})
export class TopMenuComponent implements OnInit {

  userInfo: UserInfo = new UserInfo();
  username: string;
  role: string;
  public isOrgSwitched: boolean = false;
  public isReadyForEmergency: boolean = false;
  public showHelp: boolean = false;
  private patientId;
  private uniqueId;
  private patientLat;
  private patientLng;
  profileImageUrl: any;
  orgLogoImageUrl: string;
  public isHelpNowRequested: boolean = false;

  @Output() toggleSidebar: EventEmitter<any> = new EventEmitter<any>();
  @Output() userInfoLoaded: EventEmitter<any> = new EventEmitter<any>();
  @ViewChild('msgbox') msgbox: MsgBoxComponent;

  constructor(private userService: UserService
    , private apportisService: ApportisHubService
    , private router: Router
    , private orgService: OrgService
    , private patientService: PatientService
    , private notifier: NotifierService
    , private themeService: ThemeService) { }

  ngOnInit() {
    if (!this.userService.isHelpFromSignin) {
      this.userService.getUserInfo().subscribe((info: any) => {
        this.username = info.firstName + ' ' + info.lastName;

        this.role = info.roles[0];
        this.profileImageUrl = info.profileImageUrl;
        this.userService.CurrentUser = info;

        this.isOrgSwitched = this.userService.CurrentUser.isOrgSwitched;
        this.userInfoLoaded.emit(info);

        if (this.role == Role.Patient || this.role == Role.Clinician) {
          this.apportisService.iniitializeHub();
        }

      });
      this.getOrganizationLogo();
      this.themeService.orgLogoImageUrl.subscribe(logo => {
        this.orgLogoImageUrl = logo;
      });
    }
  }

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  public helpNowConfirm() {
    this.showHelp = false;
    //get county and zip
    var _this = this;
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: _this.patientLat, lng: _this.patientLng } }, function (results, status) {
      if (results[1]) {
        for (var i = 0; i < results.length; i++) {
          if (results[i].types[0] === "postal_code") {
            var zipcode = results[i].address_components[0].long_name;
          }
          if (results[i].types[0] === "locality") {
            var county = results[i].address_components[1].long_name;
          }

          if (zipcode != "" && zipcode != undefined && county != "" && county != undefined)
            break;
        }
        _this.patientService.handleEmergency(_this.uniqueId).subscribe((info: any) => {
          if (info.status) {
            _this.router.navigate(['/clinicianvideo/show', info.sessionId, _this.patientId, zipcode, county]);
          }
          else {
            _this.msgbox.alert('Request has already been attended by another clincian.');
          }
        })
      }
    });
  }

  public emergencyChanged() {
    if (this.apportisService.isConnected) {
      if (this.isReadyForEmergency) {
        this.userService.enableEmergency(true).subscribe();
        this.apportisService.connection.on('helpNowRequested', (id: any, patientid: any, patientLat: any, patientLng: any) => {
          if (!this.showHelp) {
            this.uniqueId = id;
            this.patientId = patientid;
            this.patientLat = patientLat;
            this.patientLng = patientLng;
            this.showHelp = true;
            this.apportisService.connection.on('helpNowCancelled', () => {
              this.showHelp = false;
              this.apportisService.connection.off('helpNowCancelled');
            })
          }
        });
      }
      else {
        this.apportisService.connection.off('helpNowRequested');
        this.userService.enableEmergency(false).subscribe();
      }
    }
    else {
      this.msgbox.alert('Connection to the server is not established. Please try again after some time.', '');
      setTimeout(() => {
        this.isReadyForEmergency = false;
      });
    }
  }

  helpNow() {
    if (this.apportisService.isConnected) {
      this.isHelpNowRequested = true;
      navigator.geolocation.getCurrentPosition(this.sendHelpNow.bind(this), () => {
        this.sendHelpNow(null);
      }, { timeout: 3000 });
    }
    else {
      this.msgbox.alert('Connection to the server is not established. Please try again after some time.', '');
    }
  }

  private sendHelpNow(position) {
    this.apportisService.connection.on('ClinicianAvailable', (data: any) => {
      this.apportisService.connection.off('ClinicianAvailable');
      this.isHelpNowRequested = false;
      if (data.status) {
        this.router.navigate(['/app/video/show', data.sessionId]);
      }
      else
        this.msgbox.alert('No Clinician available this time. Please try again after some time.', '');
    });

    let info: any = {};
    if (position) {
      info.latitude = position.coords.latitude;
      info.longitude = position.coords.longitude;
    }

    this.patientService.helpNow(info).subscribe(status => {
      if (!status) {
        this.isHelpNowRequested = false;
        this.apportisService.connection.off('ClinicianAvailable');
        this.msgbox.alert('Error occured. Please try again after some time.', '');
      }
    }, (err => {
      this.isHelpNowRequested = false;
      this.apportisService.connection.off('ClinicianAvailable');
      this.msgbox.alert('Error occured. Please try again after some time.', '');
    }));
  }

  checkLogIn() {
    if (sessionStorage.getItem("username") != null) {
      this.username = sessionStorage.getItem("username");
      return true;
    }
    return false;
  }

  signOut() {
    this.apportisService.closeConenction();
    this.userService.CurrentUser = null;
    sessionStorage.clear();
  }
  switchToSysAdmin() {
    //this.orgService.orgId = element.clinicalOrgId;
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
      }
    );

    return false;
  }

  getOrganizationLogo() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        if (data.orgLogoUrl != null && data.orgLogoUrl != undefined && data.orgLogoUrl != '') {
          this.themeService.orgLogoImageUrl.next(data.orgLogoUrl);
          this.orgLogoImageUrl = this.themeService.orgLogoImageUrl.value;
        }
        else {
          //setting this as a default image for now. We will need to replace University_Hospital with a generic placeholder image if the organization doesn't have a logo.
          this.themeService.orgLogoImageUrl.next('../../assets/logo.png')
          this.orgLogoImageUrl = this.themeService.orgLogoImageUrl.value;
        }
      }
    )
  }
}
