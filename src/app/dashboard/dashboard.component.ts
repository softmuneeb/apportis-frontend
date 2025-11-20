import { Component, OnInit } from '@angular/core';
import { UserService } from '../user/user.service';
import { Router } from '@angular/router';
import { Role } from '../common';
import { ThemeService } from '../theme/theme.service';
import { OrgService } from '../organization/org.service';
import { Constants } from '../app.constants';
import { Title } from '@angular/platform-browser';
import { TranslateOrgSpecificPipe } from '../common/pipes/translate-org-specific.pipe';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  userRole: string;
  flag = true;
  constructor(private userService: UserService, private router: Router, private themService: ThemeService
    , private orgService: OrgService, private titleService: Title, private translateOrgSpecific: TranslateOrgSpecificPipe
  ) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle('Dashboard | ' + this.translateOrgSpecific.transform('PageTitle'));
    // set theme
    this.setTheme();
    if (this.userService.CurrentUser) {
      this.getUserRole();
      this.reDirectRoute();
    } else {
      const userLoad = this.userService.userInfoLoaded.subscribe(userInfo => {
        if (userInfo) {
          this.getUserRole();
          userLoad.unsubscribe();
          this.reDirectRoute();
        }
      });
    }
  }

  getUserRole() {
    if (this.userService.CurrentUser.roles.indexOf(Role.SysAdmin) > -1) {
      this.userRole = Role.SysAdmin;
    } else if (this.userService.CurrentUser.roles.indexOf(Role.OrgAdmin) > -1) {
      this.userRole = Role.OrgAdmin;
    } else if (this.userService.CurrentUser.roles.indexOf(Role.Patient) > -1) {
      this.userRole = Role.Patient;
    } else if (this.userService.CurrentUser.roles.indexOf(Role.ClinicAdmin) > -1) {
      this.userRole = Role.ClinicAdmin;
    } else if (this.userService.CurrentUser.roles.indexOf(Role.Clinician) > -1) {
      this.userRole = Role.Clinician;
    } else if (this.userService.CurrentUser.roles.indexOf(Role.CaseManager) > -1) {
      this.userRole = Role.Clinician;
    } else if (this.userService.CurrentUser.roles.indexOf(Role.Participants) > -1) {
      this.userRole = Role.Patient;
    } else if (this.userService.CurrentUser.roles.indexOf(Role.Family) > -1) {
      this.userRole = Role.Family;
    } else if (this.userService.CurrentUser.roles.indexOf(Role.Staff) > -1) {
      this.userRole = Role.Staff;
    } else if (this.userService.CurrentUser.roles.indexOf(Role.SocialWorker) > -1) {
      this.userRole = Role.SocialWorker;
    } else if (this.userService.CurrentUser.roles.indexOf(Role.CommunityPartner) > -1) {
      this.userRole = Role.CommunityPartner;
    }
  }

  setTheme() {
    this.orgService.getOrganizationTheme().subscribe((theme: any) => {
      let themeName = Constants.Default;
      if (theme != null && theme != '') {
        if (theme.name != null && theme.name != '') {
          if (theme.name == Constants.StrongRedFromDB) {
            themeName = Constants.StrongRed;
          } else if (theme.name == Constants.DarkRedFromDB) {
            themeName = Constants.DarkRed;
          } else if (theme.name == Constants.OhioUniversityFromDB) {
            themeName = Constants.OhioUniversity;
          } else if (theme.name == Constants.ClaymontSchoolsFromDB) {
            themeName = Constants.ClaymontSchools;
          } else if (theme.name == Constants.WrightStateUFromDB) {
            themeName = Constants.WrightState;
          } else if (theme.name == Constants.DarkGreyFromDB) {
            themeName = Constants.DarkGrey;
          }else if (theme.name == Constants.NorthAlleghenyFromDB) {
             themeName = Constants.NorthAllegheny;
          }
           else {
            themeName = theme.name;
          }
          this.themService.setActiveThem(themeName);
        } else {
          this.themService.setActiveThem(Constants.Default);
        }
      } else {
        this.themService.setActiveThem(Constants.Default);
      }
    }, err => {
      this.themService.setActiveThem(Constants.Default);
    });
  }

  reDirectRoute() {
    if (this.userRole == Role.Patient || this.userRole == Role.Participants) {
      this.router.navigate(['/app/dashboard/patient']);
    } else if (this.userRole == Role.Clinician || this.userRole == Role.CaseManager) {
      this.router.navigate(['/app/dashboard/clinician']);
    } else if (this.userRole == Role.ClinicAdmin) {
      this.router.navigate(['/app/clinics']);
    } else if (this.userRole == Role.OrgAdmin) {
      this.router.navigate(['/app/organization/info']);
    } else if (this.userRole == Role.SysAdmin) {
      this.router.navigate(['/app/organization/list']);
    } else if (this.userRole == Role.Family) {
      this.router.navigate(['/app/dashboard/family']);
    } else if (this.userRole == Role.Staff) {
      this.router.navigate(['/app/dashboard/staff']);
    } else if (this.userRole == Role.SocialWorker) {
      this.router.navigate(['/app/dashboard/socialworker']);
    } else if (this.userRole == Role.CommunityPartner) {
      this.router.navigate(['/app/announcement']);
    }
  }

}
