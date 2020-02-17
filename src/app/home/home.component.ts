import { Component, OnInit } from '@angular/core';
import { UserService } from '../user/user.service';
import { Role } from '../common';
import { ApportisHubService } from '../apportis.hub.service';
import { StringUtil } from '../common/utils/string.util';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  public showCheckIn: boolean = false;
  public objAppt: any = {};

  isSidenavActive: boolean = false;
  public roleMenuitems;

  public allMenuItems: any[] = [
    { icon: 'fas fa-home', menu: 'Home', route: '/app/dashboard/', role: '' },
    { icon: 'fas fa-sitemap', menu: 'Organizations', route: '/app/organization/list', role: Role.SysAdmin },
    { icon: 'fas fa-sitemap', menu: 'My Organization', route: '/app/organization/info', role: Role.OrgAdmin },
    { icon: 'fas fa-map-marker', menu: 'Clinics', route: '/app/clinics', role: Role.OrgAdmin + Role.ClinicAdmin },
    { icon: 'fas fa-users', menu: 'Users', route: '/app/user', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin },
    { icon: 'fas fa fa-calendar-alt', menu: 'Availability', route: '/app/availability', role: Role.Clinician },
    { icon: 'fas fa fa-calendar-check', menu: 'Appointments', route: '/app/appointment/list', role: Role.Clinician },
    { icon: 'fas fa fa-calendar', menu: 'Appointments', route: '/app/appointment/patientlist', role: Role.Patient },
    { icon: 'fas fa-users', menu: 'Clients', route: '/app/patient/list', role: Role.Clinician + Role.OrgAdmin + Role.ClinicAdmin },
    { icon: 'fas fa fa-bullhorn', menu: 'Announcement', route: '/app/announcement', role: Role.OrgAdmin + Role.ClinicAdmin },
    { icon: 'fas fa-map-marker', menu: 'Appointment Type', route: '/app/appointmenttype/list', role: Role.OrgAdmin + Role.ClinicAdmin + Role.SysAdmin }
  ];


  constructor(private userService: UserService
    , private apportisHubservice: ApportisHubService
    , private router: Router) { }

  ngOnInit() {
    let connected = this.apportisHubservice.connected.subscribe((status) => {
      if (status && this.apportisHubservice.connection) {
        this.apportisHubservice.connection.on('patientCheckedIn', (objAppt: any) => {
          if (objAppt) {
            this.objAppt = objAppt;
            this.objAppt.appointmentDt = new Date(objAppt.appointmentDt + ' ' + objAppt.startTime)
            this.showCheckIn = true;
          }
        });
        if (connected)
          connected.unsubscribe();
      }
    });
  }

  public snooze() {
    this.showCheckIn = false;

  }

  public confirmCheckIn() {
    this.showCheckIn = false;
    var _this = this;
    _this.userService.appointmentId=_this.objAppt.appointmentId
    var geocoder = new google.maps.Geocoder();
    geocoder.geocode({ 'location': { lat: _this.objAppt.latitude, lng: _this.objAppt.longitude } }, function (results, status) {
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

            _this.router.navigate(['/clinicianvideo/show', _this.objAppt.sessionId, _this.objAppt.patientId, zipcode, county]);
      }
    });
    //this.router.navigate(['/app/video/show', this.objAppt.sessionId]);
  }

  toggleSidebar() {
    this.isSidenavActive = !this.isSidenavActive;
  }

  userInfoLoaded(userInfo) {
    this.userService.CurrentUser = userInfo;
    this.roleMenuitems = this.allMenuItems.filter(function (item) {
      if (item.role == '')
        return item;
      for (let i = 0; i < userInfo.roles.length; i++) {
        if (item.role.indexOf(userInfo.roles[i]) > -1)
          return item;
      }
    });
  }
}
