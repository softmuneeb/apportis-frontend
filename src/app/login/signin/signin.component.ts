import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from 'src/app/user/user.service';
import { SignInInfo } from './signinInfo';
import { NotifierService } from "angular-notifier";
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { PatientService } from 'src/app/patient/patient.service';
import { MsgBoxComponent, MsgBoxPopupComponent } from 'src/app/common/msg-box';
import { ThemeService } from 'src/app/theme/theme.service';
import { Constants } from 'src/app/app.constants';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { SecretcodePopupComponent } from './secretcode-popup/secretcode-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { OrgService } from 'src/app/organization/org.service';
import { Title } from '@angular/platform-browser';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { OrgInfo } from 'src/app/organization/org-info';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css'],
  providers: [PatientService]
})
export class SigninComponent implements OnInit {

  public isHelpNowRequested: boolean = false;

  signinForm: FormGroup;
  signinInfo: SignInInfo = new SignInInfo();
  @ViewChild('msgbox') msgbox: MsgBoxComponent;
  private subConnection;
  type = "password";
  submitted = false;
  ipAddress: any;
  secretCode: string;
  url: any;
  enableHelpnow: boolean = false;
  orgUrl: string = null;
  ClinicianLabel: string = Constants.Clinician;
  orgId: number = 0;
  orgName: string = null;
  Is_Caa: boolean = false;
  showpwd: boolean = false;
  logoHeight: any;
  logoWidth: any;
  is_casemanagement: boolean = false;
  resourceFilePath: string;
  is_ohiounversity: boolean = false;
  orgInfo: OrgInfo;
  constructor(private userService: UserService
    , private fb: FormBuilder
    , private router: Router
    , private notifier: NotifierService
    , private apportisHubService: ApportisHubService
    , private patientService: PatientService
    , private themService: ThemeService
    , private elementRef: ElementRef
    , private titleService: Title
    , public dialog: MatDialog
    , private http: HttpClient
    , private orgservice: OrgService, private translateOrgSpecific: TranslateOrgSpecificPipe) {
    this.getIpAddress();
    this.url = window.location.hostname;
  }

  ngOnInit() {
    if (this.userService.getAuthToken()) {
      this.router.navigate(["/app/dashboard"]);
    }
    else {
      this.themService.setActiveThem(Constants.Default);
      var cname = { "cname": this.url }
      if (!this.userService.IsCheckOrgType) {
        this.userService.IsCheckOrgType = true;
        this.orgservice.checkorgansiationtype(cname).subscribe((res: OrgInfo) => {
          this.checkOrganizationInfo(res);
        });
      } else {
        this.userService.OrgInfo.subscribe(info => {
          var isRead=false;
          if(this.userService.getSessionItem(Constants.OrgSpecificResource))
             isRead=true
          if (info != undefined)
            this.checkOrganizationInfo(info,isRead);
        })
      }

      this.signinForm = this.fb.group({
        'username': new FormControl(this.signinInfo.username, [Validators.required]),
        'password': new FormControl(this.signinInfo.password, [Validators.required])
      })
    }

  }
  checkOrganizationInfo(res: OrgInfo, isReadjson = false) {
    this.orgUrl = res.orgLogoUrl ? res.orgLogoUrl : '../../assets/apportis-new-logo.png';
    this.is_casemanagement = res.isCasemanagement;
    if (this.is_casemanagement) {
      this.Is_Caa = true;
    }
    this.resourceFilePath = res.resourceFilePath;
    if (res.loginLogoHeight) {
      this.logoHeight = res.loginLogoHeight;
    }
    if (res.loginLogoWidth) {
      this.logoWidth = res.loginLogoWidth;
    }
    this.orgId = res.clinicalOrgId ? res.clinicalOrgId : 0;
    this.orgName = res.clinicalOrgName;
    if (res.clinicalOrgName == Constants.OhioUniversityOrgName)
      this.is_ohiounversity = true;
    this.userService.OrgName.next(this.orgName);
    //redaing orgSpecific label json
    if (!isReadjson)
      this.readingJson(this.resourceFilePath);
    if (res.isShowHelpNow == true) {
      this.enableHelpnow = true;
    }
    else {
      this.enableHelpnow = false
    }
  }
  public openPopup() {
    const dialogRef = this.dialog.open(SecretcodePopupComponent, {
      width: '25%',
      data: ""
    });

    dialogRef.componentInstance.messageEvent.subscribe(($event: any) => {
      let event = $event;
      if (event == "anonymous") {
        this.helpNow();
      }
      else {
        this.secretCode = event;
        this.patientService.getanonymousId(this.secretCode).subscribe((id: any) => {
          if (id > 0) {
            this.helpNow();
          }
          else {
            this.msgbox.alert('Invalid Request Code', '');
          }
        });
      }

    })


  }
  public helpNow() {
    this.isHelpNowRequested = true;
    if (!this.apportisHubService.isConnected) {
      this.apportisHubService.iniitializeHub(false);
      navigator.geolocation.getCurrentPosition(this.sendHelpNow.bind(this), () => {
        this.sendHelpNow(null);
      }, { timeout: 3000 });
    }
    else {
      navigator.geolocation.getCurrentPosition(this.helpNowProcess.bind(this), () => {
        this.helpNowProcess(null);
      }, { timeout: 3000 });
    }
  }

  public sendHelpNow(position) {
    this.subConnection = this.apportisHubService.connected.subscribe((conStatus) => {
      if (conStatus && this.apportisHubService.connection) {
        if (this.subConnection) {
          this.subConnection.unsubscribe();
        }
        this.helpNowProcess(position);
      }
    });
  }

  private helpNowProcess(position) {

    if (this.apportisHubService.connection && this.apportisHubService.isConnected) {
      this.apportisHubService.sendMessage('GetConnectionId');
      this.apportisHubService.connection.on('ConnectionId', (id) => {
        this.apportisHubService.connection.off('ConnectionId');
        this.apportisHubService.connection.on('ClinicianAvailable', (data: any) => {
          this.apportisHubService.connection.off('ClinicianAvailable');

          // this.apportisHubService.closeConenction();
          this.isHelpNowRequested = false;
          if (data.status) {
            this.userService.isHelpFromSignin = true;
            this.router.navigate(['/clientvideo/show', data.sessionId, "Anonymous"])
          }
          else {
            //this.apportisHubService.closeConenction();
            if (this.is_casemanagement)
              this.msgbox.alert('No case manager available this time. Please try again after sometime', '');
            else
              this.alert('No clinician available this time. Please try again after sometime', '');
          }
        });
        let info: any = {};
        if (position) {
          info.latitude = position.coords.latitude;
          info.longitude = position.coords.longitude;
        }
        info.uniqueId = id;

        //getting browser type and ipaddress
        info.browserType = this.getBrowserType();
        info.ip = this.ipAddress;
        if (this.secretCode != undefined) {
          info.secretCode = this.secretCode;
        }
        info.clinicOrgId = this.orgId;
        //-------
        //getting connectionId
        var signlRurl = (this.apportisHubService.connection as any).connection.transport.webSocket.url;
        var connectionId = this.apportisHubService.getParameterByName("id", signlRurl);
        this.patientService.helpNow(info).subscribe(status => {
          if (!status) {
            this.isHelpNowRequested = false;
            this.apportisHubService.connection.off('ClinicianAvailable');
            this.msgbox.alert('Error occured. Please try again after sometime', '');
            this.apportisHubService.closeConenction(connectionId);
          }
        }, (err => {
          this.msgbox.alert('Error occured. Please try again after sometime', '');
          this.apportisHubService.connection.off('ClinicianAvailable');
          this.isHelpNowRequested = false;
          this.apportisHubService.closeConenction(connectionId);
        }));

      });
    }
  }
  public alert(msg, title?, okFn?) {

    this.dialog.open(MsgBoxPopupComponent, {
      disableClose: true,
      data: {
        title: title,
        msg: msg,
        succsessFn: okFn,
        isAlert: true
      }
    });
  }
  public getBrowserType() {
    const agent = window.navigator.userAgent.toLowerCase()
    switch (true) {
      case agent.indexOf('edge') > -1:
        return 'edge';
      case agent.indexOf('opr') > -1 && !!(<any>window).opr:
        return 'opera';
      case agent.indexOf('chrome') > -1 && !!(<any>window).chrome:
        return 'chrome';
      case agent.indexOf('trident') > -1:
        return 'ie';
      case agent.indexOf('firefox') > -1:
        return 'firefox';
      case agent.indexOf('safari') > -1:
        return 'safari';
      default:
        return 'other';
    }
  }

  public getIpAddress() {
    this.userService.setIpaddress().then(ip => {
      this.ipAddress = ip;
    })
  }

  onSubmit() {
    this.submitted = true;
    if (this.signinForm.valid) {
      this.signinInfo.username = this.signinForm.value.username;
      this.signinInfo.password = this.signinForm.value.password;
      this.signinInfo.clinicalOrgId = this.orgId;
      this.signinInfo.ipAddress = this.ipAddress;
      this.userService.signIn(this.signinInfo).subscribe((data: HttpResponse<any>) => {
        this.onSigninSuccess(data);
      }, ((err: HttpErrorResponse) => {
        if (err.error == "InactiveOrg") {
          this.notifier.notify('error', 'Login failed, your organization is inactive, please contact administrator');
        }
        else {
          this.onSignInFail();
        }
      })
      )
    }
    else {
      this.notifier.notify('error', 'Invalid username/password');
    }
  }


  onSigninSuccess(data: any) {
    this.userService.setAuthToken(data['token']);
    //set Theme
    if (data['theme'] != null && data['theme'] != "") {
      //set current theme
      this.themService.currentTheme.next(data['theme'])
      this.themService.setActiveThem(data['theme'])
    }
    else {
      //set current theme
      this.themService.currentTheme.next(Constants.Default)
      this.themService.setActiveThem(Constants.Default)
    }
    this.router.navigate(["/app/dashboard"]);
  }

  onSignInFail() {
    this.notifier.notify('error', 'Wrong username or password. Please try again!');
  }
  get f() { return this.signinForm.controls; }

  readingJson(resourceFilePath) {
    //reading json
    var json = Constants.Apportis;

    if (resourceFilePath != "" && resourceFilePath != null && resourceFilePath != undefined) {
      json = resourceFilePath;

    }

    this.http.get("assets/org-translate/" + json + ".json").subscribe(data => {
      this.userService.setSessionItem(JSON.stringify(data), Constants.OrgSpecificResource);
      //set title
      this.titleService.setTitle("Sign In | " + this.translateOrgSpecific.transform("PageTitle"));
    });
  }

}
