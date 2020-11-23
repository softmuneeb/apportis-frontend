import { Component, OnInit, ViewChild } from '@angular/core';
import { UserService } from '../user/user.service';
import { Role } from '../common';
import { ApportisHubService } from '../apportis.hub.service';
import { StringUtil } from '../common/utils/string.util';
import { Router } from '@angular/router';
import { PatientService } from '../patient/patient.service';
import { constants } from 'os';
import { Constants } from '../app.constants';
import { MsgBoxComponent } from '../common/msg-box/msg.box.component';
import { WaitingRoomService } from '../waiting-room/waiting-room.service';
import { CheckinService } from '../checkin/checkin.service';
import { DatePipe } from '@angular/common';
import { TranslateOrgSpecificPipe } from '../common/pipes/translate-org-specific.pipe';
import { NotifierService } from 'angular-notifier';
import { timer } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  public showCheckIn: boolean = false;
  public waiting_room_CheckIn: boolean = false;
  public orgType: any;
  public waitingRoomType;
  public objAppt: any = {};
  private patientLat;
  private patientLng;
  @ViewChild('msgbox') msgbox: MsgBoxComponent;
  isSidenavActive: boolean = false;
  public roleMenuitems;
  public isMenu = false;
  public allMenuItems: any[];
  patientname: any;
  isclinicianCheckInWaitingRoom: boolean = false;
  isclinicianReconnectWaitingRoom: boolean = false;
  isclientReconnectWaitingRoom: boolean = false;
  isReconnectAppointmentCheckIn = false;
  clinicianName: any;
  sessionId: any;
  waitingRoomId: any;
  clinicianId: any;
  patientId: any;
  ClientLabel: string = Constants.Client;
  ClinicianLabel: string = Constants.Clinician;
  is_caa: boolean = false;
  isUniversity: boolean = false;
  dbSessionId: any;
  isReconnect = false;
  isclinicianReconnectAppointment = false;
  isTimer: any;
  isclinicianCheckInAppoitment: boolean = false;
  constructor(private userService: UserService
    , private apportisHubservice: ApportisHubService
    , private patientService: PatientService
    , private router: Router
    , private waitingRoomService: WaitingRoomService
    , private checkinService: CheckinService
    , public datepipe: DatePipe
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private notifier: NotifierService
  ) { }

  ngOnInit() {
    let connected = this.apportisHubservice.connected.subscribe((status) => {
      if (status && this.apportisHubservice.connection) {
        this.apportisHubservice.connection.on('patientCheckedIn', (objAppt: any) => {
          if (objAppt) {
            this.objAppt = objAppt;
            this.patientId = objAppt.patientId;
            let appDt = this.datepipe.transform(new Date(objAppt.appointmentDt), 'M/d/yy');
            this.objAppt.appointmentDt = new Date(appDt + ',' + objAppt.startTime)
            this.showCheckIn = true;
            this.isTimer = timer(30000);
            this.isTimer.subscribe(x => {
              if (this.showCheckIn) {
                this.showCheckIn = false;
                this.patientService.noResponseFromClinician(this.patientId, true).subscribe((info: any) => {
                });
              }
            });
          }
        });
        //Connect appointment
        this.apportisHubservice.connection.on('clinicianCheckedIn', (data: any) => {
          this.isReconnect = false;
          if (data) {
            this.objAppt = data;
            this.sessionId = data.sessionId;
            this.clinicianId = data.clinicianId;
            this.patientId = data.patientId;
            this.clinicianName = data.clinicianName;
            let appDt = this.datepipe.transform(new Date(data.appointmentDt), 'M/d/yy');
            this.objAppt.appointmentDt = new Date(appDt + ',' + data.startTime)
            this.objAppt.appointmentId = this.objAppt.appointmentId;
            this.isReconnect = false;
            if (this.apportisHubservice.isConnected) {
              navigator.geolocation.getCurrentPosition(this.geoPosition.bind(this), () => {
                this.geoPosition(null);
              }, { timeout: 3000 });
            }
            else {
              this.msgbox.alert(this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"), '');
            }
          }
          else
            this.msgbox.alert(this.translateOrgSpecific.transform("ClientNotAvailableThisTime"), '');
        });


        //reconnecting appointment
        this.apportisHubservice.connection.on('PatientReconnectToClinicianAppointment', (sessionId: any, clinicianId: any, patientId: any, name: any, dbSessionId: any, objAppt: any) => {
          var currentUrl = this.router.url;
          if (!currentUrl.includes("clinicianvideo/casemanagement/show") && !currentUrl.includes("clinicianvideo/show")) {
            this.patientId = objAppt.patientId;
            this.objAppt = objAppt;
            this.objAppt.patientName = name;
            this.objAppt.appointmentId = objAppt.appointmentId;
            this.sessionId = sessionId;
            this.dbSessionId = dbSessionId;
            let appDt = this.datepipe.transform(new Date(objAppt.appointmentDt), 'M/d/yy');
            this.objAppt.appointmentDt = new Date(appDt + ',' + objAppt.startTime)
            this.isReconnectAppointmentCheckIn = true;
            this.isTimer = timer(30000);
            this.isTimer.subscribe(x => {
              if (this.isReconnectAppointmentCheckIn) {
                this.isReconnectAppointmentCheckIn = false;
                this.patientService.noResponseFromClinician(this.patientId, true).subscribe((info: any) => {
                });
              }
            })
          }
        });
        this.apportisHubservice.connection.on('waitingRoomCheckedIn', (objAppt: any, name: any, is_update: any) => {
          if (objAppt) {
            this.patientname = name;
            if (!is_update) {
              this.waiting_room_CheckIn = true;
              setTimeout(() => {
                this.waiting_room_CheckIn = false;;
              }, 5000);
            }
            else {
              this.waiting_room_CheckIn = false;

            }
          }
        });
        //
        ///clinician disconnected
        this.apportisHubservice.connection.on('ClinicianDisconnect', (objResult: any,isAppointment:any,sessionId:any) => {
          if (objResult) {
            this.isclinicianCheckInWaitingRoom = false;
            this.notifier.notify('error', "Your call is being disconnected, " + this.ClinicianLabel + " will again try to reach you after sometimes.");
            this.isclinicianReconnectWaitingRoom = false;
          }
        });
        ///client disconnected
        this.apportisHubservice.connection.on('ClientDisconnect', (objResult: any,isAppointment:any,sessionId:any) => {
          if (objResult) {
            var currentUrl = this.router.url;
            if (!currentUrl.includes("clinicianvideo/casemanagement/show") && !currentUrl.includes("clinicianvideo/show") && sessionId==0) {
            this.notifier.notify('error', "Your call is being disconnected by the " + this.ClientLabel + ". Please reconnect again.");
            this.showCheckIn = false;
            this.isReconnectAppointmentCheckIn = false;
            this.isclientReconnectWaitingRoom = false;
            }
          }
        });
        //clinician confirm to patient waiting room reconnecting
        this.apportisHubservice.connection.on('patientReconnectWaitingRoom', (sessionId: any, patientId: any, clinicianId: any, waitingRoomId: any, dbSessionId: any, latitude: any, longitude: any, clientName: any) => {
          var currentUrl = this.router.url;
          if (!currentUrl.includes("clinicianvideo/casemanagement/show") && !currentUrl.includes("clinicianvideo/show")) {
            this.sessionId = sessionId;
            this.clinicianId = clinicianId;
            this.waitingRoomId = waitingRoomId;
            this.patientId = patientId;
            this.patientLng = longitude;
            this.patientLat = latitude;
            this.patientname = clientName;
            this.dbSessionId = dbSessionId;
            this.isclientReconnectWaitingRoom = true;
            this.isTimer = timer(30000);
            this.isTimer.subscribe(x => {
              if (this.isclientReconnectWaitingRoom) {
                this.isclientReconnectWaitingRoom = false;
                this.patientService.noResponseFromClinician(this.patientId, false).subscribe((info: any) => {
                });
              }
            })
          }
        });
        //clinician trying to reconnect
        this.apportisHubservice.connection.on('clinicianReconnectToPatientAppointment', (sessionId: any
          , patientId: any, clinicianId: any, clinicianName: any, dbSessionId: any, objappt: any) => {
          var currentUrl = this.router.url;
          this.objAppt = objappt;
          if (!currentUrl.includes("clientvideo/show")) {
            this.sessionId = sessionId;
            this.clinicianId = clinicianId;
            this.patientId = patientId;
            this.clinicianName = clinicianName;
            this.objAppt.appointmentDt = objappt.appointmentDt + ' ' + objappt.startTime;
            this.objAppt.appointmentId = objappt.appointmentId;
            this.dbSessionId=dbSessionId;
            this.isReconnect = true;
            if (this.apportisHubservice.isConnected) {
              navigator.geolocation.getCurrentPosition(this.geoPosition.bind(this), () => {
                this.geoPosition(null);
              }, { timeout: 3000 });
            }
            else {
              this.msgbox.alert(this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"), '');
            }
          }

        });
        this.clinicianCheckedInWaitingRoom()
        if (connected)
          connected.unsubscribe();
      }
    });
  }

  public snooze() {
    this.showCheckIn = false;
    this.isReconnectAppointmentCheckIn = false;
    this.patientService.clinicianSnoozeAppointment(this.patientId).subscribe((info: any) => {
    });
  }
  confirmWaitingRoomCheckIn() {
    this.waiting_room_CheckIn = false;
  }
  userInfoLoaded(userInfo) {
    var _this = this
    this.userService.CurrentUser = userInfo;
    if (userInfo.isCaseManagement) {
      this.ClientLabel = Constants.Participants;
      this.ClinicianLabel = Constants.CaseManager;
      this.is_caa = true;
    }
    if (userInfo.orgType == Constants.University) {
      this.isUniversity = true;
    }
    this.isMenu = true;
    var obj = this.userService.getSessionItem(Constants.OrgSpecificResource);
    this.initializeMenu();
    this.roleMenuitems = this.allMenuItems.filter(function (item) {

      if (item.role == '')
        return item;
      for (let i = 0; i < userInfo.roles.length; i++) {
        if (item.role.indexOf(userInfo.roles[i]) > -1) {
          if (item.menu == "Waiting Room") {
            if (userInfo.orgType == Constants.Hospital_org && userInfo.waitingRoomType != Constants.None) {

              return item;
            }

          }
          else if (item.menu == _this.translateOrgSpecific.transform("Families") && _this.isUniversity == true) {
            return item
          }
          else if (item.menu == _this.translateOrgSpecific.transform("Families") && _this.isUniversity == false) {
            return null
          }
          else if (userInfo.roles[i] == Constants.Cliadmin && item.menu == "Appointments" && userInfo.isCaseManagement) {
            return null
          }
          else {
            return item;
          }
        }

      }
    });
  }
  public confirmCheckIn() {
    this.showCheckIn = false;
    var _this = this;
    _this.userService.appointmentId = _this.objAppt.appointmentId
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: _this.objAppt.latitude, lng: _this.objAppt.longitude } }, function (results, status) {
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
      }
      else {
        zipcode = "";
        county = "";
      }
      //call the method for insert session
      var session = {
        appointmentId: _this.objAppt.appointmentId,
        patientId: _this.objAppt.patientId,
        clinicianId: 0,
        anonymousUserId: 0,
        latitude: _this.objAppt.latitude,
        longitude: _this.objAppt.longitude,
        ipAddress: _this.objAppt.ip,
        browserType: _this.objAppt.browserType,
        secretCode: 0
      }
      _this.patientService.insertSession(session).subscribe((res: any) => {
        _this.userService.getUserLicenceNumberandName().subscribe((data) => {
          if (data) {
            const name = data.firstName + " " + data.lastName;
            if (_this.is_caa) {
              _this.router.navigate(['/clinicianvideo/casemanagement/show', _this.objAppt.sessionId, 0, res.sessionId, res.secretCode, _this.objAppt.patientId, zipcode, county, name, _this.objAppt.appointmentId]);
            }
            else {
              _this.router.navigate(['/clinicianvideo/show', _this.objAppt.sessionId, 0, res.sessionId, res.secretCode, _this.objAppt.patientId, zipcode, county, name, _this.objAppt.appointmentId]);
            }
          }
        });
      })
    });
  }
  confirmReconnectAppointmentByClinician() {
    this.isReconnectAppointmentCheckIn = false;
    var _this = this;
    _this.userService.appointmentId = _this.objAppt.appointmentId
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: _this.objAppt.latitude, lng: _this.objAppt.longitude } }, function (results, status) {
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
      }
      else {
        zipcode = "";
        county = "";
      }
      _this.userService.getUserLicenceNumberandName().subscribe((data) => {
        if (data) {
          const name = data.firstName + " " + data.lastName;
          if (_this.is_caa) {
            _this.router.navigate(['/clinicianvideo/casemanagement/show', _this.sessionId, 0, _this.dbSessionId, 0, _this.patientId, zipcode, county, name, _this.objAppt.appointmentId]);
          }
          else {
            _this.router.navigate(['/clinicianvideo/show', _this.sessionId, 0, _this.dbSessionId, 0, _this.patientId, zipcode, county, name, _this.objAppt.appointmentId]);
          }
        }
      });
    });

  }
  ConfirmReconnectingWaitingRoomByClinician() {
    this.isclientReconnectWaitingRoom = false;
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
      }
      else {
        zipcode = "";
        county = "";
      }
      _this.userService.getUserLicenceNumberandName().subscribe((data) => {
        if (data) {
          const name = data.firstName + " " + data.lastName;
          if (_this.is_caa) {
            _this.router.navigate(['/clinicianvideo/casemanagement/show', _this.sessionId, _this.patientId, _this.waitingRoomId, name, _this.dbSessionId, zipcode, county]);
          }
          else {
            _this.router.navigate(['/clinicianvideo/show', _this.sessionId, _this.patientId, _this.waitingRoomId, name, _this.dbSessionId, zipcode, county]);
          }
        }
      });
    });
  }
  toggleSidebar() {
    this.isSidenavActive = !this.isSidenavActive;
  }


  ClinicainCheckInWaitingRoomConfirm() {
  
    this.isclinicianCheckInWaitingRoom = false;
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
      }
      else {
        zipcode = "";
        county = "";
      }
      var session = {
        appointmentId: 0,
        patientId: _this.patientId,
        clinicianId: _this.clinicianId,
        anonymousUserId: 0,
        latitude: _this.patientLat,
        longitude: _this.patientLng,
        ipAddress: _this.userService.getIpaddress(),
        browserType: _this.userService.getBrowserType(),
        secretCode: null,
        uniqueId: "0",
        waitingroomId: _this.waitingRoomId
      }
      _this.patientService.insertSession(session).subscribe((resp: any) => {
        _this.waitingRoomService.UpdateStartTime(_this.waitingRoomId).subscribe(res => {
          _this.patientService.patientConnected(zipcode, county, resp.sessionId, _this.clinicianId).subscribe((info: any) => {
            _this.userService.getUsername(_this.patientId).subscribe((data) => {
              if (data) {
                const name = data.name;
                _this.router.navigate(['/app/clientvideo/show', _this.sessionId, name, resp.sessionId, _this.waitingRoomId,_this.clinicianId]);

              }
            });


          });
        })
      })

    });
  }

  ///reconnectin confirmation for participants side
  ConfirmReconnectingWaitingRoomByClient() {
    this.isclinicianReconnectWaitingRoom = false;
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
      }
      else {
        zipcode = "";
        county = "";
      }
      _this.patientService.patientConnected(zipcode, county, _this.dbSessionId, _this.clinicianId).subscribe((info: any) => {
        _this.userService.getUsername(_this.patientId).subscribe((data) => {
          if (data) {
            const name = data.name;
            _this.router.navigate(['/app/clientvideo/show', _this.sessionId, name, _this.dbSessionId, _this.waitingRoomId,_this.clinicianId]);

          }
        });
      })
    });
  }
  clinicianCheckedInWaitingRoom() {
    this.apportisHubservice.connection.on('clinicianCheckedInWaitingRoom', (sessionId: any, patientId: any, clinicianId: any, clinicianName: any, waitingRoomId: any) => {
      this.sessionId = sessionId;
      this.clinicianId = clinicianId;
      this.clinicianName = clinicianName;
      this.waitingRoomId = waitingRoomId;
      this.patientId = patientId;
      this.isReconnect = false;
      if (this.apportisHubservice.isConnected) {
        navigator.geolocation.getCurrentPosition(this.getposition.bind(this), () => {
          this.getposition(null);
        }, { timeout: 3000 });
      }
      else {
        this.msgbox.alert(this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"), '');
      }
    });
    ///reconnect session
    this.apportisHubservice.connection.on('clinicianReconnectWaitingRoom', (sessionId: any, patientId: any, clinicianId: any, clinicianName: any, waitingRoomId: any, dbSessionId: any) => {
      var currentUrl = this.router.url;
      this.isReconnect = true;
      if (!currentUrl.includes("clientvideo/show")) {
        this.sessionId = sessionId;
        this.clinicianId = clinicianId;
        this.clinicianName = clinicianName;
        this.waitingRoomId = waitingRoomId;
        this.patientId = patientId;
        this.dbSessionId = dbSessionId;

        if (this.apportisHubservice.isConnected) {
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
    let info: any = {};
    if (this.isReconnect)
      this.isclinicianReconnectWaitingRoom = true;
    else
      this.isclinicianCheckInWaitingRoom = true;

    this.isTimer = timer(30000);
    this.isTimer.subscribe(x => {
      if (this.isclinicianReconnectWaitingRoom || this.isclinicianCheckInWaitingRoom) {
        if (this.isReconnect)
          this.isclinicianReconnectWaitingRoom = false;
        else
          this.isclinicianCheckInWaitingRoom = false;

        this.patientService.noResponseFromClient(this.clinicianId, false).subscribe((info: any) => {
        });
      }
    })
    if (position) {
      this.patientLat = position.coords.latitude;
      this.patientLng = position.coords.longitude;
    }
    else {
      this.patientLat = 0;
      this.patientLng = 0;
    }
  }
  geoPosition(position) {
    if (this.isReconnect) {
      this.isclinicianReconnectAppointment = true

    }
    else {
      this.isclinicianCheckInAppoitment = true;
    }
    this.isTimer = timer(30000);
    this.isTimer.subscribe(x => {
      if (this.isclinicianReconnectAppointment || this.isclinicianCheckInAppoitment) {
        if (this.isReconnect)
          this.isclinicianReconnectAppointment = false;
        else
          this.isclinicianCheckInAppoitment = false;

        this.patientService.noResponseFromClient(this.clinicianId, true).subscribe((info: any) => {
        });
      }

    });
    let info: any = {};
    if (position) {
      this.patientLat = position.coords.latitude;
      this.patientLng = position.coords.longitude;
    } else {
      this.patientLat = 0;
      this.patientLng = 0;
    }
  }

  //cancel click for connecting and  reconnecting waiting room from participants
  CheckInCancel() {
    this.checkinService.leave_from_waiting_room(this.waitingRoomId, true).subscribe((data: any) => {
      if (data) {
        this.isclinicianCheckInWaitingRoom = false;
        this.isclinicianReconnectWaitingRoom = false;
        this.patientService.patientDeclinedAppointment(this.patientId, this.clinicianId).subscribe((info: any) => {

        });
      }
    });
  }
  rejectAppointment() {
    this.isclinicianReconnectAppointment = false;
    this.isclinicianCheckInAppoitment = false;
    this.patientService.patientDeclinedAppointment(this.patientId, this.clinicianId).subscribe((info: any) => {

    });
  }
  ClinicainReconnectConfirm() {
    this.isclinicianReconnectAppointment = false;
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
        _this.patientService.patientConnected(zipcode, county, _this.dbSessionId, _this.clinicianId).subscribe((info: any) => {
          _this.userService.getUsername(_this.patientId).subscribe((data) => {
            if (data) {
              const name = data.name;
              _this.router.navigate(['/app/clientvideo/show',  _this.sessionId, name,_this.dbSessionId, _this.clinicianId]);
            }
          });
        });
      }
      else {
        _this.patientService.patientConnected(zipcode, county, _this.sessionId, _this.clinicianId).subscribe((info: any) => {
          _this.userService.getUsername(_this.patientId).subscribe((data) => {
            if (data) {
              const name = data.name;
              _this.router.navigate(['/app/clientvideo/show', _this.sessionId, name,_this.dbSessionId, _this.clinicianId]);
            }
          });
        });
      }
    });
  }
  ClinicianSnoozeReconnectingCall() {
    this.isclientReconnectWaitingRoom = false;
    this.patientService.clinicianSnoozeAppointment(this.patientId).subscribe((info: any) => {
    });
  }
  initializeMenu() {
    this.allMenuItems = [
      { icon: 'fas fa-home', menu: this.translateOrgSpecific.transform("Home"), route: '/app/dashboard/', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin + Role.LocationAdmin + Role.Staff + Role.Family},
      { icon: 'fas fa-home', menu: this.translateOrgSpecific.transform("Home"), route: '/app/dashboard/patient', role: Role.Patient + Role.Participants },
      { icon: 'fas fa-home', menu: this.translateOrgSpecific.transform("Home"), route: '/app/dashboard/clinician', role: Role.CaseManager + Role.Clinician },
      { icon: 'fas fa-sitemap', menu: this.translateOrgSpecific.transform("Organizations"), route: '/app/organization/list', role: Role.SysAdmin },
      { icon: 'fas fa-sitemap', menu: this.translateOrgSpecific.transform("MyOrganization"), route: '/app/organization/info', role: Role.OrgAdmin },
      { icon: 'fas fa-map-marker', menu: this.translateOrgSpecific.transform("Clinics"), route: '/app/clinics', role: Role.OrgAdmin + Role.ClinicAdmin },
      { icon: 'fas fa fa-calendar-alt', menu: this.translateOrgSpecific.transform("ClinicsAvailability"), route: '/app/clinichour/clinicHours', role: Role.OrgAdmin + Role.ClinicAdmin },
      { icon: 'fas fa-users', menu: this.translateOrgSpecific.transform("Users"), route: '/app/user', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin + Role.LocationAdmin },
      { icon: 'fas fa fa-calendar-alt', menu: this.translateOrgSpecific.transform("Availability"), route: '/app/availability', role: Role.Clinician + Role.CaseManager },
      { icon: 'fas fa fa-calendar-check', menu: this.translateOrgSpecific.transform("Appointments"), route: '/app/appointment/list', role: Role.Clinician + Role.CaseManager },
      { icon: 'fas fa fa-calendar-check', menu: this.translateOrgSpecific.transform("Appointments"), route: '/app/appointment/clinicadminlist', role: Role.ClinicAdmin },
      { icon: 'fas fa fa-calendar', menu: this.translateOrgSpecific.transform("Appointments"), route: '/app/appointment/patientlist', role: Role.Patient + Role.Participants },
      { icon: 'fas fa-user-friends', menu: this.translateOrgSpecific.transform("WaitingRoom"), route: '/app/waitingroom', role: Role.Clinician + Role.CaseManager },
      { icon: 'fas fa-home', menu: this.translateOrgSpecific.transform("Families"), route: '/app/family/list', role: Role.Clinician + Role.OrgAdmin + Role.ClinicAdmin },
      { icon: 'fas fa-users', menu: this.translateOrgSpecific.transform("Clients"), route: '/app/patient/list', role: Role.Clinician + Role.OrgAdmin + Role.ClinicAdmin + Role.CaseManager + Role.LocationAdmin },
      { icon: 'fas fa fa-bullhorn', menu: this.translateOrgSpecific.transform("Announcements"), route: '/app/announcement', role: Role.OrgAdmin + Role.ClinicAdmin },
      { icon: 'fas fa-map-marker', menu: this.translateOrgSpecific.transform("AppointmentTypes"), route: '/app/appointmenttype/list', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin },
      { icon: 'fas fa-user-check', menu: this.translateOrgSpecific.transform("WaitingRoom"), route: this.is_caa ? '/app/checkin/checkin-casemangmnt' : '/app/checkin', role: Role.Patient + Role.Participants },
      { icon: 'fas fa-file-export', menu: this.translateOrgSpecific.transform("Resources"), route: '/app/resources', role: Role.OrgAdmin + Role.ClinicAdmin + Role.Clinician + Role.Patient + Role.CaseManager + Role.Participants + Role.Family + Role.Staff},
      { icon: 'fas fa-file-export', menu: this.translateOrgSpecific.transform("ResourceCategories"), route: '/app/resourcescategory', role: Role.OrgAdmin },
      { icon: 'fas fa-envelope', menu: this.translateOrgSpecific.transform("EmailConfiguration"), route: '/app/emailConfig/list', role: Role.SysAdmin },
    ];
    if (this.is_caa) {
      // this.allMenuItems.push({ icon: 'fas fa-chart-bar', menu: this.translateOrgSpecific.transform("Reports"), route: '/app/report/caaReport', role: Role.CaseManager + Role.LocationAdmin + Role.OrgAdmin + Role.ClinicAdmin  
      this.allMenuItems.push({
        icon: 'fas fa-chart-bar', menu: this.translateOrgSpecific.transform("Reports"), role: Role.CaseManager + Role.LocationAdmin + Role.OrgAdmin + Role.ClinicAdmin
        , children: [
          {
            icon: 'fas fa-list-alt ', menu: 'Cases', route: '/app/report/caaCaseReport', role: Role.CaseManager + Role.LocationAdmin + Role.OrgAdmin + Role.ClinicAdmin
          },
          { icon: 'fas fa-address-card', menu: 'Age & County', route: '/app/report/caaReport', role: Role.CaseManager + Role.LocationAdmin + Role.OrgAdmin + Role.ClinicAdmin }
        ]
      })
    }
    else {
      this.allMenuItems.push({ icon: 'fas fa-chart-bar', menu: this.translateOrgSpecific.transform("Reports"), route: '/app/report/list', role: Role.OrgAdmin + Role.ClinicAdmin })
    }
  }


  public ClinicainCheckInConfirm() {
    this.isclinicianCheckInAppoitment = false;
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
      }
      else {
        zipcode = "";
        county = "";
      }
      var session = {
        appointmentId: _this.objAppt.appointmentId,
        patientId: _this.patientId,
        clinicianId: _this.clinicianId,
        anonymousUserId: 0,
        latitude: _this.patientLat,
        longitude: _this.patientLng,
        ipAddress: _this.userService.getIpaddress(),
        browserType: _this.userService.getBrowserType(),
        secretCode: null,
        uniqueId: 0
      }
      _this.patientService.insertSession(session).subscribe((res: any) => {
        _this.patientService.patientConnected(zipcode, county, res.sessionId, _this.clinicianId).subscribe((info: any) => {
          _this.userService.getUsername(_this.patientId).subscribe((data) => {
            if (data) {
              const name = data.name;
              _this.router.navigate(['/app/clientvideo/show', _this.sessionId, name,res.sessionId,_this.clinicianId]);
            }
          });
        });
      })
    });
  }

}
