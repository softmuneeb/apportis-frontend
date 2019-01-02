import { Component, OnInit } from '@angular/core';
import { UserService } from '../user/user.service';
import { Router } from '@angular/router';
import { HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  userRole: string;

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit() {
    this.getUserRole();
    // if (this.userService.CurrentUser == null) {
    //   this.userService.getUserInfo().subscribe(
    //     (data: any) =>
    //     {
    //       this.userService.CurrentUser = data;
    //       this.getUserRole();
    //     },
    //   )
    // }
    // else {
    //   this.getUserRole();
    // }
  }

  getUserRole() {
    debugger;
    switch (this.userService.CurrentUser.role) {
      case ("Patient"): {
        this.userRole = "Patient";
        break;
      }
      case ("Clinician"): {
        this.userRole = "Clinician";
        break;
      }
      case ("System Administrator"): {
        this.userRole = "System Administrator";
        break;
      }
      case ("Organization Administrator"): {
        this.userRole = "Organization Administrator";
        break;
      }
      case ("Clinic Administrator"): {
        this.userRole = "Clinic Administrator";
        break;
      }
    }
    // if (this.userService.CurrentUser.roles.length == 1) {
    //   switch (this.userService.CurrentUser.roles[0]) {
    //     case ("Patient"): {
    //       this.userRole = "Patient";
    //       break;
    //     }
    //     case ("Clinician"): {
    //       this.userRole = "Clinician";
    //       break;
    //     }
    //     case ("System Administrator"): {
    //       this.userRole = "System Administrator";
    //       break;
    //     }
    //     case ("Organization Administrator"): {
    //       this.userRole = "Organization Administrator";
    //       break;
    //     }
    //     case ("Clinic Administrator"): {
    //       this.userRole = "Clinic Administrator";
    //       break;
    //     }
    //   }
    // }
  }
}
