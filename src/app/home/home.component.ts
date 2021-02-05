import { Component, OnInit, ViewChild } from '@angular/core';
import { UserService } from '../user/user.service';
import { Role } from '../common';
import { ApportisHubService } from '../apportis.hub.service';
import { Router } from '@angular/router';
import { PatientService } from '../patient/patient.service';
import { Constants } from '../app.constants';
import { MsgBoxComponent } from '../common/msg-box/msg.box.component';
import { WaitingRoomService } from '../waiting-room/waiting-room.service';
import { CheckinService } from '../checkin/checkin.service';
import { DatePipe } from '@angular/common';
import { TranslateOrgSpecificPipe } from '../common/pipes/translate-org-specific.pipe';
import { NotifierService } from 'angular-notifier';
import { ConfirmPopupInfo } from './confirm-popup-info';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { ConfirmBoxComponent } from '../common/confirm-box/confirm-box.component';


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
  clinicianName: any;
  sessionId: any;
  waitingRoomId: any;
  clinicianId: any;
  patientId: any;
  ClientLabel: string = Constants.Client;
  ClinicianLabel: string = Constants.Clinician;
  is_caa: boolean = false;
  isUniversity: boolean = false;
  is_enable_covid_tracking: boolean = false;
  dbSessionId: any;
  isReconnect = false;
  isTimer: any;
  confirmPopupInfo = new ConfirmPopupInfo();
  modalOption: NgbModalOptions = {};
  modelReference: any = [];
  orgName: string;
  constructor(private userService: UserService
    , private apportisHubservice: ApportisHubService
    , private patientService: PatientService
    , private router: Router
    , private waitingRoomService: WaitingRoomService
    , private checkinService: CheckinService
    , public datepipe: DatePipe
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private notifier: NotifierService
    , private modalService: NgbModal
  ) { }

  ngOnInit() {
    let connected: any;
    connected = this.apportisHubservice.connected.subscribe((status) => {
      if (status && this.apportisHubservice.connection) {

        //Connect appointment
        this.apportisHubservice.connection.on('clinicianCheckedIn', (data: any) => {
          this.confirmPopupInfo = new ConfirmPopupInfo();
          this.confirmPopupInfo.isReconnect = false;
          if (data) {
            this.confirmPopupInfo.sessionId = data.sessionId;
            this.confirmPopupInfo.clinicianId = data.clinicianId;
            this.confirmPopupInfo.patientId = data.patientId;
            this.confirmPopupInfo.clinicianName = data.clinicianName;
            let appDt = this.datepipe.transform(new Date(data.appointmentDt), 'M/d/yy');
            this.confirmPopupInfo.appointmentDt = new Date(appDt + ',' + data.startTime)
            this.confirmPopupInfo.appointmentId = data.appointmentId;
            this.confirmPopupInfo.isReconnect = false;
            this.confirmPopupInfo.timerOff = false;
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
          this.confirmPopupInfo = new ConfirmPopupInfo();
          this.confirmPopupInfo.patientId = objAppt.patientId;
          this.confirmPopupInfo.patientname = name;
          this.confirmPopupInfo.appointmentId = objAppt.appointmentId;
          this.confirmPopupInfo.sessionId = sessionId;
          this.confirmPopupInfo.dbSessionId = dbSessionId;
          let appDt = this.datepipe.transform(new Date(objAppt.appointmentDt), 'M/d/yy');
          this.confirmPopupInfo.appointmentDt = new Date(appDt + ',' + objAppt.startTime);
          this.confirmPopupInfo.timerOff = false;
          this.confirmPopupInfo.latitude = objAppt.latitude;
          this.confirmPopupInfo.longitude = objAppt.longitude;
          if (this.checkSameSession(dbSessionId, this.ClinicianLabel) == false) {
            let modalRef = null;
            this.setUpModel();

            modalRef = this.modalService.open(ConfirmBoxComponent, this.modalOption);
            modalRef.componentInstance.data = { message: this.translateOrgSpecific.transform(this.ClientLabel) + ' (' + this.confirmPopupInfo.patientname + ') has been trying to reconnect you for the appointment scheduled at ' + this.datepipe.transform(new Date(this.confirmPopupInfo.appointmentDt), 'MMM d, y h:mm:ss a') + '. Do you want to check-in now?', user: this.ClinicianLabel, popupdata: this.confirmPopupInfo };

            this.modelReference.push({ model: modalRef, userId: this.confirmPopupInfo.patientId });

            modalRef.result.then((result) => {
              if (result) {
                this.modelReference = this.modelReference.filter(x => x.userId != result.data.patientId);
                if (result.result == 'Confirm') {
                  this.confirmReconnectAppointmentByClinician(result.data);
                }
                else if (result.result == 'Snooze') {
                  this.snooze(result.data);
                }
                else if (result.result == this.translateOrgSpecific.transform("Timeout")) {
                  this.patientService.noResponseFromClinician(result.data.patientId, true).subscribe((info: any) => {
                  });
                }
              }

            });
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
        this.apportisHubservice.connection.on('ClinicianDisconnect', (objResult: any, isAppointment: any, sessionId: any, userId: any) => {
          if (objResult) {
            this.modelReference.forEach(element => {
              if (element.userId == userId) {
                element.model.close();
                this.notifier.notify('error', "Your call is being disconnected, " + this.translateOrgSpecific.transform(this.ClinicianLabel) + " will again try to reach you after sometimes");
              }
            })
            this.modelReference = this.modelReference.filter(x => x.userId != userId);
          }
        });


        ///client disconnected
        this.apportisHubservice.connection.on('ClientDisconnect', (objResult: any, isAppointment: any, sessionId: any, userId: any) => {
          if (objResult) {
            var currentUrl = this.router.url;
            if (!currentUrl.includes("clinicianvideo/casemanagement/show") && !currentUrl.includes("clinicianvideo/show")) {
              this.modelReference.forEach(element => {
                if (element.userId == userId) {
                  element.model.close();
                  this.notifier.notify('error', "Your call is being disconnected by the " + this.translateOrgSpecific.transform(this.ClientLabel) + ". Please reconnect again");
                }
              })
              this.modelReference = this.modelReference.filter(x => x.userId != userId);
            }
          }
        });


        //clinician confirm to patient waiting room reconnecting
        this.apportisHubservice.connection.on('patientReconnectWaitingRoom', (sessionId: any, patientId: any, clinicianId: any, waitingRoomId: any, dbSessionId: any, latitude: any, longitude: any, clientName: any) => {
          var currentUrl = this.router.url;
          this.confirmPopupInfo = new ConfirmPopupInfo();
          this.confirmPopupInfo.sessionId = sessionId;
          this.confirmPopupInfo.clinicianId = clinicianId;
          this.confirmPopupInfo.waitingRoomId = waitingRoomId;
          this.confirmPopupInfo.patientId = patientId;
          this.confirmPopupInfo.longitude = longitude;
          this.confirmPopupInfo.latitude = latitude;
          this.confirmPopupInfo.patientname = clientName;
          this.confirmPopupInfo.dbSessionId = dbSessionId;
          this.confirmPopupInfo.timerOff = false;
          if (this.checkSameSession(dbSessionId, this.ClinicianLabel) == false) {
            let modalRef = null;
            this.setUpModel();

            modalRef = this.modalService.open(ConfirmBoxComponent, this.modalOption);
            modalRef.componentInstance.data = { message: this.translateOrgSpecific.transform(this.ClientLabel) + ' (' + this.confirmPopupInfo.patientname + ') has been trying to reconnect you to the waiting room. Do you want to check-in now?', user: this.ClinicianLabel, popupdata: this.confirmPopupInfo };

            this.modelReference.push({ model: modalRef, userId: this.confirmPopupInfo.patientId });

            modalRef.result.then((result) => {
              if (result) {
                this.modelReference = this.modelReference.filter(x => x.userId != result.data.patientId);
                if (result.result == this.translateOrgSpecific.transform("Confirm")) {
                  this.ConfirmReconnectingWaitingRoomByClinician(result.data);
                }
                else if (result.result == this.translateOrgSpecific.transform("Snooze")) {
                  this.ClinicianSnoozeReconnectingCall(result.data);
                }
                else if (result.result == this.translateOrgSpecific.transform("Timeout")) {
                  this.patientService.noResponseFromClinician(result.data.patientId, false).subscribe((info: any) => {
                  });
                }
              }

            });
          }
        });


        //clinician trying to reconnect
        this.apportisHubservice.connection.on('clinicianReconnectToPatientAppointment', (sessionId: any
          , patientId: any, clinicianId: any, clinicianName: any, dbSessionId: any, objappt: any) => {
          var currentUrl = this.router.url;
          this.confirmPopupInfo = new ConfirmPopupInfo();
          this.confirmPopupInfo.sessionId = sessionId;
          this.confirmPopupInfo.clinicianId = clinicianId;
          this.confirmPopupInfo.patientId = patientId;
          this.confirmPopupInfo.clinicianName = clinicianName;
          this.confirmPopupInfo.appointmentDt = objappt.appointmentDt + ' ' + objappt.startTime;
          this.confirmPopupInfo.appointmentId = objappt.appointmentId;
          this.confirmPopupInfo.dbSessionId = dbSessionId;
          this.confirmPopupInfo.isReconnect = true;
          this.confirmPopupInfo.timerOff = false;
          if (this.apportisHubservice.isConnected) {
            navigator.geolocation.getCurrentPosition(this.geoPosition.bind(this), () => {
              this.geoPosition(null);
            }, { timeout: 3000 });
          }
          else {
            this.msgbox.alert(this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"), '');
          }
        });
        this.clinicianCheckedInWaitingRoom()
        if (connected)
          connected.unsubscribe();
      }
    });
  }

  checkSameSession(sessionId, userRole) {
    var result = false;
    let currentUrl = this.router.url;
    var s_id = this.userService.getSessionStorageItem("SessionId");
    s_id == undefined ? 0 : s_id;
    if (userRole == Constants.Client || userRole == Constants.Participants) {
      if (currentUrl.includes("clientvideo/show") && Number(sessionId) == Number(s_id)) {
        result = true;
      }
    } else {
      if ((currentUrl.includes("clinicianvideo/casemanagement/show") || currentUrl.includes("clinicianvideo/show")) && Number(sessionId) == Number(s_id)) {
        result = true;
      }
    }
    return result;
  }

  public snooze(details) {
    this.patientService.clinicianSnoozeAppointment(details.patientId).subscribe((info: any) => {
    });
  }


  confirmWaitingRoomCheckIn() {
    this.waiting_room_CheckIn = false;
  }

  userInfoLoaded(userInfo) {
    this.orgName = userInfo.orgName;
    if (userInfo.orgType == Constants.University || userInfo.orgType == Constants.School) {
    }
    var _this = this
    this.userService.CurrentUser = userInfo;
    if (userInfo.isCaseManagement) {
      this.ClientLabel = Constants.Participants;
      this.ClinicianLabel = Constants.CaseManager;
      this.is_caa = true;
    }
    this.is_enable_covid_tracking = userInfo.isCovidTracking;
    if (userInfo.orgType == Constants.University || userInfo.orgType == Constants.School) {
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
          if (item.label == "Waiting Room") {
            if (userInfo.orgType == Constants.Hospital_org && userInfo.waitingRoomType != Constants.None) {
              return item;
            }
          }
          else if (item.label == _this.translateOrgSpecific.transform("Families") && _this.isUniversity == true) {
            return item
          }
          else if (item.label == _this.translateOrgSpecific.transform("Families") && _this.isUniversity == false) {
            return null
          }
          else if (userInfo.roles[i] == Constants.Cliadmin && item.label == "Appointments" && userInfo.isCaseManagement) {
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

  confirmReconnectAppointmentByClinician(details) {
    var currentUrl = this.router.url;
    var _this = this;
    _this.userService.appointmentId = details.appointmentId;
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: details.latitude, lng: details.longitude } }, function (results, status) {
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
          if (currentUrl.includes("clinicianvideo/casemanagement/show") || currentUrl.includes("clinicianvideo/show")) {
            _this.snooze(details);
          }
          else {
            if (_this.is_caa) {
              _this.router.navigate(['/clinicianvideo/casemanagement/show', details.sessionId, 0, details.dbSessionId, 0, details.patientId, zipcode, county, name, details.appointmentId]);
            }
            else {
              _this.router.navigate(['/clinicianvideo/show', details.sessionId, 0, details.dbSessionId, 0, details.patientId, zipcode, county, name, details.appointmentId]);
            }
          }

        }
      });
    });

  }



  ConfirmReconnectingWaitingRoomByClinician(details) {
    var currentUrl = this.router.url;
    var _this = this;
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: details.latitude, lng: details.longitude } }, function (results, status) {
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
          if (currentUrl.includes("clinicianvideo/casemanagement/show") || currentUrl.includes("clinicianvideo/show")) {
            _this.ClinicianSnoozeReconnectingCall(details);
          }
          else {
            if (_this.is_caa) {
              _this.router.navigate(['/clinicianvideo/casemanagement/show', details.sessionId, details.patientId, details.waitingRoomId, name, details.dbSessionId, zipcode, county]);
            }
            else {
              _this.router.navigate(['/clinicianvideo/show', details.sessionId, details.patientId, details.waitingRoomId, name, details.dbSessionId, zipcode, county]);
            }
          }

        }
      });
    });
  }


  toggleSidebar() {
    this.isSidenavActive = !this.isSidenavActive;
  }


  ClinicainCheckInWaitingRoomConfirm(details) {
    var currentUrl = this.router.url;
    //get county and zip
    var _this = this;
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: details.latitude, lng: details.longitude } }, function (results, status) {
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
        patientId: details.patientId,
        clinicianId: details.clinicianId,
        anonymousUserId: 0,
        latitude: details.latitude,
        longitude: details.longitude,
        ipAddress: _this.userService.getIpaddress(),
        browserType: _this.userService.getBrowserType(),
        secretCode: null,
        uniqueId: "0",
        waitingroomId: details.waitingRoomId
      }
      _this.patientService.insertSession(session).subscribe((resp: any) => {
        _this.waitingRoomService.UpdateStartTime(details.waitingRoomId).subscribe(res => {
          _this.patientService.patientConnected(zipcode, county, resp.sessionId, details.clinicianId).subscribe((info: any) => {
            _this.userService.getUsername(details.patientId).subscribe((data) => {
              if (data) {
                const name = data.name;
                if (currentUrl.includes("clientvideo/show")) {
                  _this.CheckInCancel(details);
                }
                else {
                  _this.router.navigate(['/clientvideo/show', details.sessionId, name, resp.sessionId, details.waitingRoomId, details.clinicianId]);
                }

              }
            });
          });
        })
      })

    });
  }


  ///reconnectin confirmation for participants side
  ConfirmReconnectingWaitingRoomByClient(details) {
    var currentUrl = this.router.url;
    //get county and zip
    var _this = this;
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: details.latitude, lng: details.longitude } }, function (results, status) {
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
      _this.patientService.patientConnected(zipcode, county, details.dbSessionId, details.clinicianId).subscribe((info: any) => {
        _this.userService.getUsername(details.patientId).subscribe((data) => {
          if (data) {
            const name = data.name;
            if (currentUrl.includes("clientvideo/show")) {
              _this.CheckInCancel(details);
            }
            else {
              _this.router.navigate(['/clientvideo/show', details.sessionId, name, details.dbSessionId, details.waitingRoomId, details.clinicianId]);
            }
          }
        });
      })
    });
  }

  clinicianCheckedInWaitingRoom() {

    this.apportisHubservice.connection.on('clinicianCheckedInWaitingRoom', (sessionId: any, patientId: any, clinicianId: any, clinicianName: any, waitingRoomId: any) => {
      this.confirmPopupInfo = new ConfirmPopupInfo();
      this.confirmPopupInfo.sessionId = sessionId;
      this.confirmPopupInfo.clinicianId = clinicianId;
      this.confirmPopupInfo.clinicianName = clinicianName;
      this.confirmPopupInfo.waitingRoomId = waitingRoomId;
      this.confirmPopupInfo.patientId = patientId;
      this.confirmPopupInfo.isReconnect = false;
      this.confirmPopupInfo.timerOff = false;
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
      this.confirmPopupInfo = new ConfirmPopupInfo();
      this.confirmPopupInfo.isReconnect = true;
      this.confirmPopupInfo.sessionId = sessionId;
      this.confirmPopupInfo.clinicianId = clinicianId;
      this.confirmPopupInfo.clinicianName = clinicianName;
      this.confirmPopupInfo.waitingRoomId = waitingRoomId;
      this.confirmPopupInfo.patientId = patientId;
      this.confirmPopupInfo.dbSessionId = dbSessionId;
      this.confirmPopupInfo.timerOff = false;

      if (this.apportisHubservice.isConnected) {
        navigator.geolocation.getCurrentPosition(this.getposition.bind(this), () => {
          this.getposition(null);
        }, { timeout: 3000 });
      }
      else {
        this.msgbox.alert(this.translateOrgSpecific.transform("ConnectionNotEstablishedMsg"), '');
      }
    });

  }


  getposition(position) {
    let info: any = {};
    let modalRef = null;
    this.setUpModel();
    if (position) {
      this.confirmPopupInfo.latitude = position.coords.latitude;
      this.confirmPopupInfo.longitude = position.coords.longitude;
    }
    else {
      this.confirmPopupInfo.latitude = 0;
      this.confirmPopupInfo.longitude = 0;
    }
    var isSessionSame = false;
    if (this.confirmPopupInfo.isReconnect) {
      isSessionSame = this.checkSameSession(this.confirmPopupInfo.dbSessionId, this.ClientLabel);
    }
    if (!isSessionSame) {
      modalRef = this.modalService.open(ConfirmBoxComponent, this.modalOption);
      if (this.confirmPopupInfo.isReconnect) {
        modalRef.componentInstance.data = { message: this.translateOrgSpecific.transform(this.ClinicianLabel) + ' (' + this.confirmPopupInfo.clinicianName + ') has been trying to reconnect you to the waiting room. Do you want to check-in now?', user: this.ClientLabel, popupdata: this.confirmPopupInfo };
      }
      else {
        modalRef.componentInstance.data = { message: this.translateOrgSpecific.transform(this.ClinicianLabel) + ' (' + this.confirmPopupInfo.clinicianName + ') has been checked in to the waiting room. Do you want to check-in now?', user: this.ClientLabel, popupdata: this.confirmPopupInfo };
      }

      this.modelReference.push({ model: modalRef, userId: this.confirmPopupInfo.clinicianId });

      modalRef.result.then((result) => {
        if (result) {
          this.modelReference = this.modelReference.filter(x => x.userId != result.data.clinicianId);
          if (result.data.isReconnect && result.result == this.translateOrgSpecific.transform("Accept")) {
            this.ConfirmReconnectingWaitingRoomByClient(result.data);
          }
          else if (!result.data.isReconnect && result.result == this.translateOrgSpecific.transform("Accept")) {
            this.ClinicainCheckInWaitingRoomConfirm(result.data);
          }
          else if (result.result == this.translateOrgSpecific.transform("Reject")) {
            this.CheckInCancel(result.data);
          }
          else if (result.result == this.translateOrgSpecific.transform("Timeout")) {
            this.patientService.noResponseFromClient(result.data.clinicianId, false).subscribe((info: any) => {
            });
          }
        }

      });
    }
  }


  setUpModel() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'msgpopupstyle';
  }


  geoPosition(position) {
    let modalRef = null;
    this.setUpModel();

    let info: any = {};
    if (position) {
      this.confirmPopupInfo.latitude = position.coords.latitude;
      this.confirmPopupInfo.longitude = position.coords.longitude;
    }
    else {
      this.confirmPopupInfo.latitude = 0;
      this.confirmPopupInfo.longitude = 0;
    }
    var isSessionSame = false;
    if (this.confirmPopupInfo.isReconnect) {
      isSessionSame = this.checkSameSession(this.confirmPopupInfo.dbSessionId, this.ClientLabel);
    }
    if (!isSessionSame) {
      modalRef = this.modalService.open(ConfirmBoxComponent, this.modalOption);
      if (this.confirmPopupInfo.isReconnect) {
        modalRef.componentInstance.data = { message: this.translateOrgSpecific.transform(this.ClinicianLabel) + ' (' + this.confirmPopupInfo.clinicianName + ') has been trying to reconnect you for the appointment scheduled at ' + this.datepipe.transform(new Date(this.confirmPopupInfo.appointmentDt), 'MMM d, y h:mm:ss a') + '.Do you want to check-in now?', user: this.ClientLabel, popupdata: this.confirmPopupInfo };
      }
      else {
        modalRef.componentInstance.data = { message: this.translateOrgSpecific.transform("YouHaveAnAppointmentScheduledAt") + ' ' + this.datepipe.transform(new Date(this.confirmPopupInfo.appointmentDt), 'MMM d, y h:mm:ss a') + '.' + this.translateOrgSpecific.transform(this.ClinicianLabel) + ' (' + this.confirmPopupInfo.clinicianName + ') has checked in. Do you want to check-in now?', user: this.ClientLabel, popupdata: this.confirmPopupInfo };
      }
      this.modelReference.push({ model: modalRef, userId: this.confirmPopupInfo.clinicianId });
      // after popup close
      modalRef.result.then((result) => {

        if (result) {
          this.modelReference = this.modelReference.filter(x => x.userId != result.data.clinicianId);

          if (result.data.isReconnect && result.result == this.translateOrgSpecific.transform("Accept")) {
            this.ClinicainReconnectConfirm(result.data);
          }
          else if (!result.data.isReconnect && result.result == this.translateOrgSpecific.transform("Accept")) {
            this.ClinicainCheckInConfirm(result.data);
          }
          else if (result.result == this.translateOrgSpecific.transform("Reject")) {
            this.rejectAppointment(result.data);
          }
          else if (result.result == this.translateOrgSpecific.transform("Timeout")) {
            this.patientService.noResponseFromClient(result.data.clinicianId, true).subscribe((info: any) => {
            });
          }
        }
      });
    }
  }



  //cancel click for connecting and  reconnecting waiting room from participants
  CheckInCancel(details) {
    this.checkinService.leave_from_waiting_room(details.waitingRoomId, true).subscribe((data: any) => {
      if (data) {
        this.patientService.patientDeclinedAppointment(details.patientId, details.clinicianId).subscribe((info: any) => {
        });
      }
    });
  }

  rejectAppointment(details) {
    this.patientService.patientDeclinedAppointment(details.patientId, details.clinicianId).subscribe((info: any) => {

    });
  }

  ClinicainReconnectConfirm(details) {
    var currentUrl = this.router.url;
    //get county and zip
    var _this = this;
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: details.latitude, lng: details.longitude } }, function (results, status) {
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
        _this.patientService.patientConnected(zipcode, county, details.dbSessionId, details.clinicianId).subscribe((info: any) => {
          _this.userService.getUsername(details.patientId).subscribe((data) => {
            if (data) {
              const name = data.name;
              if (currentUrl.includes("clientvideo/show")) {
                _this.rejectAppointment(details);
              }
              else {
                _this.router.navigate(['/clientvideo/show', details.sessionId, name, details.dbSessionId, details.clinicianId]);
              }

            }
          });
        });
      }
      else {
        _this.patientService.patientConnected(zipcode, county, details.sessionId, details.clinicianId).subscribe((info: any) => {
          _this.userService.getUsername(details.patientId).subscribe((data) => {
            if (data) {
              const name = data.name;
              if (currentUrl.includes("clientvideo/show")) {
                _this.rejectAppointment(details);
              }
              else {
                _this.router.navigate(['/clientvideo/show', details.sessionId, name, details.dbSessionId, details.clinicianId]);
              }
            }
          });
        });
      }
    });
  }

  ClinicianSnoozeReconnectingCall(details) {
    this.patientService.clinicianSnoozeAppointment(details.patientId).subscribe((info: any) => {
    });
  }

  initializeMenu() {
    // this.allMenuItems = [
    //   { icon: 'fas fa-home', menu: this.translateOrgSpecific.transform("Home"), route: '/app/dashboard/', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin + Role.LocationAdmin + Role.Staff + Role.Family },
    //   { icon: 'fas fa-home', menu: this.translateOrgSpecific.transform("Home"), route: '/app/dashboard/patient', role: Role.Patient + Role.Participants },
    //   { icon: 'fas fa-home', menu: this.translateOrgSpecific.transform("Home"), route: '/app/dashboard/clinician', role: Role.CaseManager + Role.Clinician },
    //   { icon: 'fas fa-sitemap', menu: this.translateOrgSpecific.transform("Organizations"), route: '/app/organization/list', role: Role.SysAdmin },
    //   { icon: 'fas fa-sitemap', menu: this.translateOrgSpecific.transform("MyOrganization"), route: '/app/organization/info', role: Role.OrgAdmin },
    //   { icon: 'fas fa-map-marker', menu: this.translateOrgSpecific.transform("Clinics"), route: '/app/clinics', role: Role.OrgAdmin + Role.ClinicAdmin },
    //   { icon: 'fas fa fa-calendar-alt', menu: this.translateOrgSpecific.transform("ClinicsAvailability"), route: '/app/clinichour/clinicHours', role: Role.OrgAdmin + Role.ClinicAdmin },
    //   { icon: 'fas fa-users', menu: this.translateOrgSpecific.transform("Users"), route: '/app/user', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin + Role.LocationAdmin },
    //   { icon: 'fas fa fa-calendar-alt', menu: this.translateOrgSpecific.transform("Availability"), route: '/app/availability', role: Role.Clinician + Role.CaseManager },
    //   { icon: 'fas fa fa-calendar-check', menu: this.translateOrgSpecific.transform("Appointments"), route: '/app/appointment/list', role: Role.Clinician + Role.CaseManager },
    //   { icon: 'fas fa fa-calendar-check', menu: this.translateOrgSpecific.transform("Appointments"), route: '/app/appointment/clinicadminlist', role: Role.ClinicAdmin },
    //   { icon: 'fas fa fa-calendar', menu: this.translateOrgSpecific.transform("Appointments"), route: '/app/appointment/patientlist', role: Role.Patient + Role.Participants },
    //   { icon: 'fas fa-user-friends', menu: this.translateOrgSpecific.transform("WaitingRoom"), route: '/app/waitingroom', role: Role.Clinician + Role.CaseManager },
    //   { icon: 'fas fa-home', menu: this.translateOrgSpecific.transform("Families"), route: '/app/family/list', role: Role.Clinician + Role.OrgAdmin + Role.ClinicAdmin },
    //   { icon: 'fas fa-users', menu: this.translateOrgSpecific.transform("Clients"), route: '/app/patient/list', role: Role.Clinician + Role.OrgAdmin + Role.ClinicAdmin + Role.CaseManager + Role.LocationAdmin },
    //   { icon: 'fas fa fa-bullhorn', menu: this.translateOrgSpecific.transform("Announcements"), route: '/app/announcement', role: Role.OrgAdmin + Role.ClinicAdmin },
    //   { icon: 'fas fa-map-marker', menu: this.translateOrgSpecific.transform("AppointmentTypes"), route: '/app/appointmenttype/list', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin },
    //   { icon: 'fas fa-user-check', menu: this.translateOrgSpecific.transform("WaitingRoom"), route: this.is_caa ? '/app/checkin/checkin-casemangmnt' : '/app/checkin', role: Role.Patient + Role.Participants },
    //   { icon: 'fas fa-file', menu: this.translateOrgSpecific.transform("ResourceCategories"), route: '/app/resourcescategory', role: Role.OrgAdmin + Role.SysAdmin },
    //   { icon: 'fas fa-copy', menu: this.translateOrgSpecific.transform("Resources"), route: '/app/resources', role: Role.OrgAdmin + Role.ClinicAdmin + Role.Clinician + Role.Patient + Role.CaseManager + Role.Participants + Role.Family + Role.Staff + Role.SysAdmin },
    //   { icon: 'fas fa-file-export', menu: this.translateOrgSpecific.transform("MoveResources"), route: '/app/moveresource', role: Role.SysAdmin },
    //   { icon: 'fas fa-envelope', menu: this.translateOrgSpecific.transform("EmailConfiguration"), route: '/app/emailConfig/list', role: Role.SysAdmin },
    //   { icon: 'fas fa-clipboard-list', menu: this.translateOrgSpecific.transform("CovidTrackingMenu"), route: '/app/covidtracking/orglist', role: Role.SysAdmin },
    //   { icon: 'fas fa-upload', menu: this.translateOrgSpecific.transform("ImportUsers"), route: '/app/upload', role: Role.OrgAdmin },
    // ];
    // if (this.is_enable_covid_tracking) {
    //   this.allMenuItems.push(
    //     { icon: 'fas fa-clipboard-list', menu: this.translateOrgSpecific.transform("CovidTrackingMenu"), route: '/app/covidtracking/info', role: Role.Clinician + Role.CaseManager },
    //   )
    // }
    // if (this.is_caa) {
    //   this.allMenuItems.push({ icon: 'fas fa-file-export', menu: this.translateOrgSpecific.transform("FoodandShelters"), route: '/app/food-shelters', role: Role.OrgAdmin + Role.ClinicAdmin },
    //     { icon: 'fas fa-file-export', menu: this.translateOrgSpecific.transform("CountyEmergencyInfo"), route: '/app/county-emergency-info', role: Role.OrgAdmin + Role.ClinicAdmin },
    //   )

    //   this.allMenuItems.push({
    //     icon: 'fas fa-chart-bar', menu: this.translateOrgSpecific.transform("Reports"), role: Role.CaseManager + Role.LocationAdmin + Role.OrgAdmin + Role.ClinicAdmin
    //     , children: [
    //       {
    //         icon: 'fas fa-list-alt ', menu: 'Cases', route: '/app/report/caaCaseReport', role: Role.CaseManager + Role.LocationAdmin + Role.OrgAdmin + Role.ClinicAdmin
    //       },
    //       { icon: 'fas fa-address-card', menu: 'Age & County', route: '/app/report/caaReport', role: Role.CaseManager + Role.LocationAdmin + Role.OrgAdmin + Role.ClinicAdmin }
    //     ]
    //   })
    // }
    // else {
    //   this.allMenuItems.push({ icon: 'fas fa-chart-bar', menu: this.translateOrgSpecific.transform("Reports"), route: '/app/report/list', role: Role.OrgAdmin + Role.ClinicAdmin })
    // }


    this.allMenuItems = [
      { label: this.translateOrgSpecific.transform("Home"), faIcon: 'fas fa-home', link: '/app/dashboard/', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin + Role.LocationAdmin + Role.Staff + Role.Family },
      { label: this.translateOrgSpecific.transform("Home"), faIcon: 'fas fa-home', link: '/app/dashboard/patient', role: Role.Patient + Role.Participants },
      { label: this.translateOrgSpecific.transform("Home"), faIcon: 'fas fa-home', link: '/app/dashboard/clinician', role: Role.CaseManager + Role.Clinician },
      { label: this.translateOrgSpecific.transform("Organizations"), faIcon: 'fas fa-sitemap', link: '/app/organization/list', role: Role.SysAdmin },
      { label: this.translateOrgSpecific.transform("MyOrganization"), faIcon: 'fas fa-sitemap', link: '/app/organization/info', role: Role.OrgAdmin },
      { label: this.translateOrgSpecific.transform("Clinics"), faIcon: 'fas fa-map-marker', link: '/app/clinics', role: Role.OrgAdmin + Role.ClinicAdmin },
      { label: this.translateOrgSpecific.transform("ClinicsAvailability"), faIcon: 'fas fa fa-calendar-alt', link: '/app/clinichour/clinicHours', role: Role.OrgAdmin + Role.ClinicAdmin },
      { label: this.translateOrgSpecific.transform("Users"), faIcon: 'fas fa-users', link: '/app/user', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin + Role.LocationAdmin },
      { label: this.translateOrgSpecific.transform("Availability"), faIcon: 'fas fa fa-calendar-alt', link: '/app/availability', role: Role.Clinician + Role.CaseManager },
      { label: this.translateOrgSpecific.transform("Appointments"), faIcon: 'fas fa fa-calendar-check', link: '/app/appointment/list', role: Role.Clinician + Role.CaseManager },
      { label: this.translateOrgSpecific.transform("Appointments"), faIcon: 'fas fa fa-calendar-check', link: '/app/appointment/clinicadminlist', role: Role.ClinicAdmin },
      { label: this.translateOrgSpecific.transform("Appointments"), faIcon: 'fas fa fa-calendar', link: '/app/appointment/patientlist', role: Role.Patient + Role.Participants },
      { label: this.translateOrgSpecific.transform("WaitingRoom"), faIcon: 'fas fa-user-friends', link: '/app/waitingroom', role: Role.Clinician + Role.CaseManager },
      { label: this.translateOrgSpecific.transform("Families"), faIcon: 'fas fa-home', link: '/app/family/list', role: Role.Clinician + Role.OrgAdmin + Role.ClinicAdmin },
      { label: this.translateOrgSpecific.transform("Clients"), faIcon: 'fas fa-users', link: '/app/patient/list', role: Role.Clinician + Role.OrgAdmin + Role.ClinicAdmin + Role.CaseManager + Role.LocationAdmin },
      { label: this.translateOrgSpecific.transform("Announcements"), faIcon: 'fas fa fa-bullhorn', link: '/app/announcement', role: Role.OrgAdmin + Role.ClinicAdmin },
      { label: this.translateOrgSpecific.transform("AppointmentTypes"), faIcon: 'fas fa-map-marker', link: '/app/appointmenttype/list', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin },
      { label: this.translateOrgSpecific.transform("WaitingRoom"), faIcon: 'fas fa-user-check', link: this.is_caa ? '/app/checkin/checkin-casemangmnt' : '/app/checkin', role: Role.Patient + Role.Participants },
      { label: this.translateOrgSpecific.transform("ResourceCategories"), faIcon: 'fas fa-file', link: '/app/resourcescategory', role: Role.OrgAdmin + Role.SysAdmin },
      { label: this.translateOrgSpecific.transform("Resources"), faIcon: 'fas fa-copy', link: '/app/resources', role: Role.OrgAdmin + Role.ClinicAdmin + Role.Clinician + Role.Patient + Role.CaseManager + Role.Participants + Role.Family + Role.Staff + Role.SysAdmin },
      { label: this.translateOrgSpecific.transform("MoveResources"), faIcon: 'fas fa-file-export', link: '/app/moveresource', role: Role.SysAdmin },
      { label: this.translateOrgSpecific.transform("EmailConfiguration"), faIcon: 'fas fa-envelope', link: '/app/emailConfig/list', role: Role.SysAdmin },
      { label: this.translateOrgSpecific.transform("CovidTrackingMenu"), faIcon: 'fas fa-clipboard-list', link: '/app/covidtracking/orglist', role: Role.SysAdmin },
      { label: this.translateOrgSpecific.transform("ImportUsers"), faIcon: 'fas fa-upload', link: '/app/upload', role: Role.OrgAdmin },
    ];
    if (this.is_enable_covid_tracking) {
      this.allMenuItems.push(
        { label: this.translateOrgSpecific.transform("CovidTrackingMenu"), faIcon: 'fas fa-clipboard-list', link: '/app/covidtracking/info', role: Role.Clinician + Role.CaseManager },
      )
    }
    if (this.is_caa) {
      this.allMenuItems.push({ label: this.translateOrgSpecific.transform("FoodandShelters"), faIcon: 'fas fa-file-export', link: '/app/food-shelters', role: Role.OrgAdmin + Role.ClinicAdmin },
        { label: this.translateOrgSpecific.transform("CountyEmergencyInfo"), faIcon: 'fas fa-file-export', link: '/app/county-emergency-info', role: Role.OrgAdmin + Role.ClinicAdmin },
      )

      this.allMenuItems.push({
        label: this.translateOrgSpecific.transform("Reports"), faIcon: 'fas fa-chart-bar', role: Role.CaseManager + Role.LocationAdmin + Role.OrgAdmin + Role.ClinicAdmin
        , items: [
          {
            label: 'Cases', faIcon: 'fas fa-list-alt ', link: '/app/report/caaCaseReport', role: Role.CaseManager + Role.LocationAdmin + Role.OrgAdmin + Role.ClinicAdmin
          },
          { label: 'Age & County', faIcon: 'fas fa-address-card', link: '/app/report/caaReport', role: Role.CaseManager + Role.LocationAdmin + Role.OrgAdmin + Role.ClinicAdmin }
        ]
      })
    }
    else {
      this.allMenuItems.push({ label: this.translateOrgSpecific.transform("Reports"), faIcon: 'fas fa-chart-bar', link: '/app/report/list', role: Role.OrgAdmin + Role.ClinicAdmin })
    }
  }


  public ClinicainCheckInConfirm(details) {
    var currentUrl = this.router.url;
    //get county and zip
    var _this = this;
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: details.latitude, lng: details.longitude } }, function (results, status) {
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
        appointmentId: details.appointmentId,
        patientId: details.patientId,
        clinicianId: details.clinicianId,
        anonymousUserId: 0,
        latitude: details.latitude,
        longitude: details.longitude,
        ipAddress: _this.userService.getIpaddress(),
        browserType: _this.userService.getBrowserType(),
        secretCode: null,
        uniqueId: 0
      }
      _this.patientService.insertSession(session).subscribe((res: any) => {
        _this.patientService.patientConnected(zipcode, county, res.sessionId, details.clinicianId).subscribe((info: any) => {
          _this.userService.getUsername(details.patientId).subscribe((data) => {
            if (data) {
              const name = data.name;
              if (currentUrl.includes("clientvideo/show")) {
                _this.rejectAppointment(details);
              }
              else {
                _this.router.navigate(['/clientvideo/show', details.sessionId, name, res.sessionId, details.clinicianId]);
              }
            }
          });
        });
      })
    });
  }

}
