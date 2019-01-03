import { Component, OnInit } from '@angular/core';
import { UserService } from '../user/user.service';
import { Router } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Role } from '../common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  userRole: string;

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit() {
    //alert(this.userService.CurrentUser);
    if (this.userService.CurrentUser) {
      this.getUserRole();
    }
    else {
      let userLoad = this.userService.userInfoLoaded.subscribe(userInfo => {
        if (userInfo) {
          this.getUserRole();
          userLoad.unsubscribe();
        }
      });
    }
  }

  getUserRole() {

    if (this.userService.CurrentUser.roles.indexOf(Role.SysAdmin) > -1)
      this.userRole = Role.SysAdmin;
    else if (this.userService.CurrentUser.roles.indexOf(Role.OrgAdmin) > -1)
      this.userRole = Role.OrgAdmin;
    else if (this.userService.CurrentUser.roles.indexOf(Role.Patient) > -1)
      this.userRole = Role.Patient;
    else if (this.userService.CurrentUser.roles.indexOf(Role.ClinicAdmin) > -1)
      this.userRole = Role.ClinicAdmin;
    else if (this.userService.CurrentUser.roles.indexOf(Role.Clinician) > -1)
      this.userRole = Role.Clinician;

  }
}
