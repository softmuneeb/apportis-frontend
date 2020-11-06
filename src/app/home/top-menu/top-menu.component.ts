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
import { HttpClient } from '@angular/common/http';
import { Constants } from 'src/app/app.constants';
import { WaitingRoomService } from 'src/app/waiting-room/waiting-room.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserData } from 'src/app/user/user.data';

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
  orgName: string;
  is_client: boolean = false;
  public isOrgSwitched: boolean = false;
  public isReadyForEmergency: boolean = false;
  public showHelp: boolean = false;
  public isclinicianCheckIn: boolean = false;
  private patientId;
  private uniqueId;
  private patientLat;
  private patientLng;
  private browserType;
  private ipAddress;
  private ip;
  private secretCode;
  private clinicianId;
  private sessionId;
  private appointmentId;
  profileImageUrl: any;
  orgLogoImageUrl: string;
  public isHelpNowRequested: boolean = false;
  is_university: boolean = false;

  @Output() toggleSidebar: EventEmitter<any> = new EventEmitter<any>();
  @Output() userInfoLoaded: EventEmitter<any> = new EventEmitter<any>();
  @ViewChild('msgbox') msgbox: MsgBoxComponent;
  userOrganizationType: string;
  is_hospital_organisation: boolean = true;
  count: any;
  is_count_available: boolean = false;
  waitingRoomlevel: string;
  clinicianName: string;
  appt_date: any;
  isClinician: boolean = false;
  ClientLabel: string = Constants.Client;
  ClinicianLabel: string = Constants.Clinician;
  PatientLabel: string = Constants.Patient;
  is_Caa: boolean = false;
  is_CaseManagement: boolean = true;
  logoHeight: any = 50;
  logoWidth: any = 130;
  isclinicianReconnect = false;
  isReconnect = false;
  dbSessionId: string;
  timeout;
  isClinicianDisconnect = false;
  constructor(private userService: UserService
    , private apportisService: ApportisHubService
    , private router: Router
    , private orgService: OrgService
    , private patientService: PatientService
    , private notifier: NotifierService
    , private themeService: ThemeService
    , private http: HttpClient
    , private apportisHubservice: ApportisHubService
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private waitingroomService: WaitingRoomService) { }

  ngOnInit() {
    if (this.userService.isHelpFromSignin == undefined || !this.userService.isHelpFromSignin) {
      if (this.userService.getAuthToken()) {
        this.userService.getUserInfo().subscribe((info: any) => {
          if (info) {
            this.username = info.firstName + ' ' + info.lastName;
            if (this.username.length > 55) {
              this.username = this.username.substring(0, 55);
            }
            this.role = info.roles[0];
            ///get initialize the apportis connection
            if (this.role == Role.Patient || this.role == Role.Clinician || this.role == Constants.CaseManager || this.role == Constants.Participants) {
              this.apportisService.iniitializeHub();
            }
            if (this.role == Role.Participants || this.role == Role.Patient) {
              this.is_client = true;
            }
            this.orgName = info.orgName;
            if (info.isCaseManagement == undefined) {
              this.is_CaseManagement = false;
            } else {
              this.is_CaseManagement = info.isCaseManagement;
              if (info.roles[0] == Role.ClinicAdmin) {
                this.role = Role.LocationAdmin;
              }
            }
            //reading Json
            this.readingJson(this.orgName, info);
            // CAA labels
            if (this.is_CaseManagement) {
              this.ClientLabel = Constants.Participants;
              this.PatientLabel = Constants.Participants;
              this.ClinicianLabel = Constants.CaseManager;
              this.is_Caa = true;
            }
            this.isClinician = this.role == this.ClinicianLabel ? true : false;
            this.profileImageUrl = info.profileImageUrl;
            this.userService.CurrentUser = info;
            this.isOrgSwitched = this.userService.CurrentUser.isOrgSwitched;
            // this.userInfoLoaded.emit(info);
            this.getOrganizationDetails();
            this.themeService.orgLogoImageUrl.subscribe(logo => {
              this.orgLogoImageUrl = logo;
            });
          }
        });
      }
    }
    let connected = this.apportisHubservice.connected.subscribe((status) => {
      if (status && this.apportisHubservice.connection) {
        if (this.apportisHubservice.connection) {
          //this.apportisHubservice.InitilizeConnection("GetConnectionStarted");
          this.initializeHub();
          this.apportisHubservice.connection.on('waitingRoomCheckedIn', (objAppt: any, name: any, is_updation: any) => {
            if (objAppt) {
              this.getPatientCount();
            }
          });
          //clinician checkin
          this.clinicianCheckIn();

          ///clinician disconnected
          this.apportisHubservice.connection.on('ClinicianDisconnect', (objResult: any) => {
            if (objResult) {
              this.isClinicianDisconnect = true;
              if (this.isclinicianCheckIn) {
                this.isclinicianCheckIn = false;
                this.notifier.notify('error', "Your call is being disconnected by the " + this.ClinicianLabel + ". Please reconnect again.");
              }
              if (this.isclinicianReconnect) {
                clearTimeout(this.timeout);
                this.isclinicianReconnect = false;
                this.notifier.notify('error', "Your call is being disconnected by the " + this.ClinicianLabel + ". Please reconnect again.");
              }
            }
          });
        }
        if (connected)
          connected.unsubscribe();
      }
    });
    this.userService.imageUrl.subscribe(url => {
      if (url != "" && url != undefined)
        this.profileImageUrl = url;
    })
  }

  initializeHub() {
    if (this.role == this.ClinicianLabel) {
      var isAvailable = this.userService.getSessionItem(Constants.Available);
      if (isAvailable != undefined && isAvailable != "" && isAvailable != null) {
        if (isAvailable == "true") {
          this.isReadyForEmergency = true;
          if (this.userOrganizationType == Constants.Opi_org) {
            this.userService.enableEmergency(true).subscribe();
            this.apportisService.connection.on('helpNowRequested', (id: any, patientid: any, patientLat: any, patientLng: any, browserType: any, ipAddress: any, secretCode: any) => {
              if (!this.showHelp) {
                this.uniqueId = id;
                this.patientId = patientid;
                this.patientLat = patientLat;
                this.patientLng = patientLng;
                this.browserType = browserType;
                this.ipAddress = ipAddress;
                this.secretCode = secretCode;
                this.showHelp = true;
                this.apportisService.connection.on('helpNowCancelled', () => {
                  this.showHelp = false;
                  this.apportisService.connection.off('helpNowCancelled');
                });
              }
            });
          }
          else {
            this.userService.teleMedicine(true).subscribe();
          }
        }
        else {
          this.isReadyForEmergency = false;
        }
      }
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
      var zipcode = "";
      var county = "";
      if (results[1]) {
        for (var i = 0; i < results.length; i++) {
          if (results[i].types[0] === "postal_code") {
            zipcode = results[i].address_components[0].long_name;
          }
          if (results[i].types[0] === "administrative_area_level_2") {
            county = results[i].address_components[0].long_name;
          }
        }
        _this.patientService.handleEmergency(_this.uniqueId).subscribe((info: any) => {

          if (info.status) {
            var session = {
              appointmentId: 0,
              patientId: _this.patientId,
              clinicianId: 0,
              anonymousUserId: 0,
              latitude: _this.patientLat,
              longitude: _this.patientLng,
              ipAddress: _this.ipAddress,
              browserType: _this.browserType,
              secretCode: _this.secretCode,
              uniqueId: _this.uniqueId
            }
            //call the method for insert session
            _this.patientService.insertSession(session).subscribe((res: any) => {
              _this.userService.getUserLicenceNumberandName().subscribe((data) => {
                if (data) {
                  const name = data.firstName + " " + data.lastName;
                  if (_this.is_CaseManagement) {
                    _this.router.navigate(['/clinicianvideo/casemanagement/show', info.sessionId, _this.uniqueId, res.sessionId, res.secretCode, _this.patientId, zipcode, county, name]);

                  }
                  else {
                    _this.router.navigate(['/clinicianvideo/show', info.sessionId, _this.uniqueId, res.sessionId, res.secretCode, _this.patientId, zipcode, county, name]);

                  }


                }
              });
              // _this.router.navigate(['/app/clientvideo/show', info.sessionId]);
            })

          }
          else {
            _this.msgbox.alert(this.translateOrgSpecific.transform("RequestAlreadyAttendedByAnotherClincian"));
          }
        })
      }
      else {
        _this.patientService.handleEmergency(_this.uniqueId).subscribe((info: any) => {

          if (info.status) {
            var session = {
              appointmentId: 0,
              patientId: _this.patientId,
              clinicianId: 0,
              anonymousUserId: 0,
              latitude: _this.patientLat,
              longitude: _this.patientLng,
              ipAddress: _this.ipAddress,
              browserType: _this.browserType,
              secretCode: _this.secretCode,
              uniqueId: _this.uniqueId
            }
            //call the method for insert session
            _this.patientService.insertSession(session).subscribe((res: any) => {

              _this.userService.getUserLicenceNumberandName().subscribe((data) => {
                if (data) {
                  const name = data.firstName + " " + data.lastName;
                  _this.router.navigate(['/clinicianvideo/show', info.sessionId, _this.uniqueId, res.sessionId, res.secretCode, _this.patientId, zipcode, county, name]);
                }
              });
            })

          }
          else {
            _this.msgbox.alert(this.translateOrgSpecific.transform("RequestAlreadyAttendedByAnotherClincian"));
          }
        })
      }
    });
  }

  public ClinicainCheckInConfirm() {
    this.isclinicianCheckIn = false;
    //get county and zip
    var _this = this;
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: _this.patientLat, lng: _this.patientLng } }, function (results, status) {
      var zipcode = "";
      var county = "";
      if (results[1]) {
        for (var i = 0; i < results.length; i++) {
          if (results[i].types[0] === "postal_code") {
            zipcode = results[i].address_components[0].long_name;
          }
          if (results[i].types[0] === "administrative_area_level_2") {
            county = results[i].address_components[0].long_name;
          }
        }
        var session = {
          appointmentId: _this.appointmentId,
          patientId: _this.patientId,
          clinicianId: _this.clinicianId,
          anonymousUserId: 0,
          latitude: _this.patientLat,
          longitude: _this.patientLng,
          ipAddress: _this.userService.getIpaddress(),
          browserType: _this.getBrowserType(),
          secretCode: null,
          uniqueId: _this.uniqueId
        }
        _this.patientService.insertSession(session).subscribe((res: any) => {
          _this.patientService.patientConnected(zipcode, county, res.sessionId, _this.clinicianId).subscribe((info: any) => {
            _this.userService.getUsername(_this.patientId).subscribe((data) => {
              if (data) {
                const name = data.name;
                _this.router.navigate(['/app/clientvideo/show', _this.sessionId, name]);
              }
            });
          });
        })
      }
      else {
        var session = {
          appointmentId: _this.appointmentId,
          patientId: _this.patientId,
          clinicianId: _this.clinicianId,
          anonymousUserId: 0,
          latitude: _this.patientLat,
          longitude: _this.patientLng,
          ipAddress: _this.userService.getIpaddress(),
          browserType: _this.getBrowserType(),
          secretCode: null,
          uniqueId: _this.uniqueId
        }

        _this.patientService.insertSession(session).subscribe((res: any) => {

          _this.patientService.patientConnected(zipcode, county, res.sessionId, _this.clinicianId).subscribe((info: any) => {

            _this.userService.getUsername(_this.patientId).subscribe((data) => {
              if (data) {
                const name = data.name;
                _this.router.navigate(['/app/clientvideo/show', _this.sessionId, name]);

              }
            });

          });


        })

      }

    });
  }
  checkInCancel() {
    clearTimeout(this.timeout);
    this.isclinicianCheckIn = false;
    this.isclinicianReconnect = false;
    this.patientService.patientDeclinedAppointment(this.patientId, this.clinicianId).subscribe((info: any) => {

    });
  }
  ClinicainReconnectConfirm() {
    clearTimeout(this.timeout);
    this.isclinicianReconnect = false;
    //get county and zip
    var _this = this;
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: _this.patientLat, lng: _this.patientLng } }, function (results, status) {
      var zipcode = "";
      var county = "";
      if (results[1]) {
        for (var i = 0; i < results.length; i++) {
          if (results[i].types[0] === "postal_code") {
            zipcode = results[i].address_components[0].long_name;
          }
          if (results[i].types[0] === "administrative_area_level_2") {
            county = results[i].address_components[0].long_name;
          }
        }
        _this.patientService.patientConnected(zipcode, county, _this.sessionId, _this.clinicianId).subscribe((info: any) => {
          _this.userService.getUsername(_this.patientId).subscribe((data) => {
            if (data) {
              const name = data.name;
              _this.router.navigate(['/app/clientvideo/show', _this.sessionId, name]);
            }
          });
        });
      }
      else {
        _this.patientService.patientConnected(zipcode, county, _this.sessionId, _this.clinicianId).subscribe((info: any) => {
          _this.userService.getUsername(_this.patientId).subscribe((data) => {
            if (data) {
              const name = data.name;
              _this.router.navigate(['/app/clientvideo/show', _this.sessionId, name]);
            }
          });
        });
      }
    });
  }

  public emergencyChanged() {
    if (this.apportisService.isConnected) {
      //set into session storage
      this.userService.setSessionItem(this.isReadyForEmergency.toString(), Constants.Available)

      if (this.userOrganizationType == Constants.Opi_org) { // check organisation type  like hospital or opi

        if (this.isReadyForEmergency) {  // EnableEmergency toggle enable or not
          this.userService.enableEmergency(true).subscribe();

          this.apportisService.connection.on('helpNowRequested', (id: any, patientid: any, patientLat: any, patientLng: any, browserType: any, ipAddress: any, secretCode: any) => {
            if (!this.showHelp) {
              this.uniqueId = id;
              this.patientId = patientid;
              this.patientLat = patientLat;
              this.patientLng = patientLng;
              this.browserType = browserType;
              this.ipAddress = ipAddress;
              this.secretCode = secretCode;
              this.showHelp = true;
              this.apportisService.connection.on('helpNowCancelled', () => {
                this.showHelp = false;
                this.apportisService.connection.off('helpNowCancelled');
              });
            }
          });
        }
        else {
          this.apportisService.connection.off('helpNowRequested');
          this.userService.enableEmergency(false).subscribe();
        }

      }
      else if (this.userOrganizationType == Constants.Hospital_org) { // check organisation type  like hospital or opi

        //check  telemedicine enable or not
        if (this.isReadyForEmergency) {
          this.userService.teleMedicine(true).subscribe();
        }
        else {

          this.userService.teleMedicine(false).subscribe();

        }

      }

    }
    else {
      this.msgbox.alert(this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"), '');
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
      this.msgbox.alert(this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"), '');
    }
  }

  clinicianCheckIn() {
    this.apportisService.connection.on('clinicianCheckedIn', (data: any) => {
      this.isReconnect = false;
      if (data) {
        this.sessionId = data.sessionId;
        this.clinicianId = data.clinicianId;
        this.patientId = data.patientId;
        this.clinicianName = data.clinicianName;
        this.appt_date = data.appointmentDt + ' ' + data.startTime;
        this.appointmentId = data.appointmentId;
        if (this.apportisService.isConnected) {
          //  this.isclinicianCheckIn = true;
          navigator.geolocation.getCurrentPosition(this.getposition.bind(this), () => {
            this.getposition(null);
          }, { timeout: 3000 });
        }
        else {
          this.msgbox.alert(this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"), '');
        }
      }
      else
        this.msgbox.alert(this.translateOrgSpecific.transform("ClientNotAvailableThisTime"), '');
    });

    //clinician trying to reconnect
    this.apportisService.connection.on('clinicianReconnectToPatientAppointment', (sessionId: any
      , patientId: any, clinicianId: any, clinicianName: any, dbSessionId: any, objappt: any) => {
      var currentUrl = this.router.url;
      this.isReconnect = true;
      if (!currentUrl.includes("clientvideo/show")) {
        this.sessionId = sessionId;
        this.clinicianId = clinicianId;
        this.patientId = patientId;
        this.clinicianName = clinicianName;
        this.appt_date = objappt.appointmentDt + ' ' + objappt.startTime;
        this.appointmentId = objappt.appointmentId;
        if (this.apportisService.isConnected) {
          navigator.geolocation.getCurrentPosition(this.getposition.bind(this), () => {
            this.getposition(null);
          }, { timeout: 3000 });
        }
        else {
          this.msgbox.alert(this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"), '');
        }
      }

    });
  }

  getposition(position) {
    if (this.isReconnect)
      this.isclinicianReconnect = true;
    else
      this.isclinicianCheckIn = true;
    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => {
      this.isclinicianReconnect = false;
      if (!this.isClinicianDisconnect) {
        this.patientService.noResponseFromClient(this.clinicianId, true).subscribe((info: any) => {
        });
      } else
        this.isClinicianDisconnect = false;
    }, 30000);
    let info: any = {};
    if (position) {
      this.patientLat = position.coords.latitude;
      this.patientLng = position.coords.longitude;
    } else {
      this.patientLat = 0;
      this.patientLng = 0;
    }
  }

  private sendHelpNow(position) {
    this.apportisService.connection.on('ClinicianAvailable', (data: any) => {
      this.apportisService.connection.off('ClinicianAvailable');
      this.isHelpNowRequested = false;
      if (data.status) {
        this.userService.getUsername(this.patientId).subscribe((info) => {
          if (info) {
            const name = info.name;
            this.router.navigate(['/app/clientvideo/show', data.sessionId, name]);

          }
        });

      }
      else
        this.msgbox.alert(this.translateOrgSpecific.transform("NoClinicianAvailable"), '');
    });

    let info: any = {};
    if (position) {
      info.latitude = position.coords.latitude;
      info.longitude = position.coords.longitude;
    }

    //getting browser type and ipaddress
    info.browserType = this.getBrowserType();
    info.ip = this.userService.getIpaddress();
    info.secretCode = "";

    this.patientService.helpNow(info).subscribe(status => {
      if (!status) {
        this.isHelpNowRequested = false;
        this.apportisService.connection.off('ClinicianAvailable');
        this.msgbox.alert(this.translateOrgSpecific.transform("ErrorOccured"), '');
      }
    }, (err => {
      this.isHelpNowRequested = false;
      this.apportisService.connection.off('ClinicianAvailable');
      this.msgbox.alert(this.translateOrgSpecific.transform("ErrorOccured"), '');
    }));
  }

  checkLogIn() {
    if (localStorage.getItem("username") != null) {
      this.username = localStorage.getItem("username");
      return true;
    }
    return false;
  }

  signOut() {
    this.apportisService.closeConenction();
    this.userService.CurrentUser = null;
    localStorage.clear();
  }
  switchToSysAdmin() {
    this.userService.switchToSysAdmin().subscribe(
      (data: any) => {
        this.userService.setAuthToken(data['token']);
        window.location.replace('/app');
      },
      (err: any) => {

        this.notifier.notify('error', this.translateOrgSpecific.transform("FailedToExitOrganization"));
      }
    );

    return false;
  }

  getOrganizationDetails() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        this.waitingRoomlevel = data.waitingRoomlevel;
        this.userOrganizationType = data.organizationType;
        if (this.role == Role.Clinician || this.role == Constants.CaseManager)
          this.getPatientCount();
        if (this.userOrganizationType == Constants.Hospital_org) {  //organisation type (hospital)//
          this.is_hospital_organisation = true;
          this.is_university = false;
        }
        else if (this.userOrganizationType == Constants.University) {
          this.is_hospital_organisation = false;
          this.is_university = true;
        }
        else {
          this.is_hospital_organisation = false;
        }
        if (data.orgLogoUrl != null && data.orgLogoUrl != undefined && data.orgLogoUrl != '') {
          this.themeService.orgLogoImageUrl.next(data.orgLogoUrl);
          this.orgLogoImageUrl = this.themeService.orgLogoImageUrl.value;
          if (data.appLogoHeight) {
            this.logoHeight = data.appLogoHeight;
          }
          if (data.appLogoWidth) {
            this.logoWidth = data.appLogoWidth;
          }
        }
        else {
          //setting this as a default image for now. We will need to replace University_Hospital with a generic placeholder image if the organization doesn't have a logo.
          this.themeService.orgLogoImageUrl.next('../../assets/logo.png')
          this.orgLogoImageUrl = this.themeService.orgLogoImageUrl.value;
        }
        //get initialize the apportis connection
        if (this.role == Role.Patient || this.role == Role.Clinician || this.role == Constants.CaseManager || this.role == Constants.Participants) {
          this.getPatientCount();
        }
      }
    )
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
  //get waiting room queue size
  getPatientCount() {

    this.waitingroomService.getPatientCount(this.waitingRoomlevel).subscribe((count: any) => {
      if (count) {
        if (count > 0 && this.userOrganizationType == Constants.Hospital_org) {
          this.count = count;
          this.is_count_available = true;
        }
        else {
          this.count = count;
          this.is_count_available = false;
        }
      } else {
        this.count = count;
        this.is_count_available = false;
      }
    });

  }

  readingJson(orgName, info) {
    //reading jason
    let promise = new Promise((resolve, reject) => {
      var json = Constants.Apportis;
      if (orgName == Constants.LancasterFairfieldCAA) {
        json = Constants.CAA;
      }
      this.http.get("assets/org-translate/" + json + ".json").toPromise().then(data => {
        this.userService.setSessionItem(JSON.stringify(data), Constants.OrgSpecificResource);
        this.userInfoLoaded.emit(info);
        resolve();
      });
    });
    return promise;
  }

}
