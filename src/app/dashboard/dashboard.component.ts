import { Component, OnInit } from '@angular/core';
import { UserService } from '../user/user.service';
import { Router } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Role } from '../common';
import { ThemeService } from '../theme/theme.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  userRole: string;
flag=true;
  constructor(private userService: UserService, private router: Router,private themService: ThemeService) { }

  ngOnInit() {
    this.themService.setActiveThem('Default');
    //alert(this.userService.CurrentUser);
    if (this.userService.CurrentUser) {
      this.getUserRole();
      this.reDirectRoute();
    }
    else {
      let userLoad = this.userService.userInfoLoaded.subscribe(userInfo => {
        if (userInfo) {
          this.getUserRole();
          userLoad.unsubscribe();
          this.reDirectRoute();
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

  reDirectRoute() {
    // if (this.userRole == Role.Patient){
    //   this.router.navigate(["/app/appointment/patientlist"]);
    // }
    if (this.userRole == Role.Patient){
      this.router.navigate(["/app/dashboard/patient"]);
    }
    else if (this.userRole == Role.Clinician ){
      this.router.navigate(["/app/dashboard/clinician"]);
    }
    else if (this.userRole == Role.ClinicAdmin){
      this.router.navigate(["/app/clinics"]);
    }
    else if (this.userRole == Role.OrgAdmin) {
      this.router.navigate(["/app/organization/info"]);
    }
    else if (this.userRole == Role.SysAdmin) {
      this.router.navigate(["/app/organization/list"]);
    }
  }

}
