import { Component, OnInit } from '@angular/core';
import { UserService } from '../user/user.service';
import { Role } from '../common';
import { ApportisHubService } from '../apportis.hub.service';
import { StringUtil } from '../common/utils/string.util';
import { VideoLoaderService } from '../video/video.loader.service';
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
    { icon: 'fa-home', menu: 'Home', route: '/app/dashboard', role: '' },
    { icon: 'fa fa-sitemap', menu: 'Organizations', route: '/app/organization/list', role: Role.SysAdmin },
    { icon: 'fa-map-marker', menu: 'Clinics', route: '/app/clinics', role: Role.OrgAdmin + Role.ClinicAdmin },
    { icon: 'fa-users', menu: 'Users', route: '/app/user', role: Role.SysAdmin + Role.OrgAdmin + Role.ClinicAdmin },
    { icon: 'fa fa-calendar-check-o', menu: 'Availability', route: '/app/availability', role: Role.Clinician },
    { icon: 'fa fa-calendar', menu: 'Appointments', route: '/app/appointment/list', role: Role.Clinician },
    { icon: 'fa fa-calendar', menu: 'Appointments', route: '/app/appointment/patientlist', role: Role.Patient },
    { icon: 'fa-users', menu: 'Patients', route: '/app/patient/list', role: Role.Clinician + Role.OrgAdmin + Role.ClinicAdmin },
    { icon: 'fa fa-bullhorn', menu: 'Announcement', route: '/app/announcement', role: Role.Patient + Role.ClinicAdmin + Role.Clinician + Role.OrgAdmin + Role.SysAdmin },
    { icon: 'fa-map-marker', menu: 'Appointment Type', route: '/app/appointmenttype/list', role: Role.OrgAdmin + Role.ClinicAdmin + Role.SysAdmin }
  ];


  constructor(private userService: UserService
    , private apportisHubservice: ApportisHubService
    , private videoLoader: VideoLoaderService
    ,private router:Router) { }

  ngOnInit() {
    let connected = this.apportisHubservice.connected.subscribe(() => {
      if (this.apportisHubservice.connection) {
        this.apportisHubservice.connection.on('patientCheckedIn', (objAppt: any) => {
          if (objAppt) {
            this.objAppt = objAppt;
            this.objAppt.appointmentDt = new Date(objAppt.appointmentDt + ' ' + objAppt.startTime)
            this.showCheckIn = true;
          }
        });

        connected.unsubscribe();
      }
    });
  }

  public snooze() {
    this.showCheckIn = false;

  }

  public confirmCheckIn() {
    this.showCheckIn = false;
    this.router.navigate(['/video']);
  //  this.videoLoader.connect('', this.userService.CurrentUser.firstName, this.objAppt.appointmentId);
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
