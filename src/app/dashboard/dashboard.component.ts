import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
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
    debugger;
    if (this.userService.CurrentUser == null) {
      this.userService.getUserInfo(localStorage.getItem("user_id")).subscribe(
        (data: any) =>
        {
          this.userService.CurrentUser = data;
          this.getUserRole();
        },
      )
    }
    else {
      this.getUserRole();
    }
  }

  getUserRole() {
    debugger;
    if (this.userService.CurrentUser.roles.length == 1) {
      switch (this.userService.CurrentUser.roles[0]) {
        case ("Patient"): {
          this.userRole = "Patient";
          break;
        }
        case ("Clinician"): {
          this.userRole = "Clinician";
          break;
        }
        case ("Administration"): {
          this.userRole = "Administration";
          break;
        }
      }
    }
  }
}
