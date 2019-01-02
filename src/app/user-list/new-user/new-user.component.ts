import { Component, OnInit } from '@angular/core';
import { AdminService } from 'src/app/user/admin.service';
import { Router } from '@angular/router';
import { RoleInfo } from '../RoleInfo';
import { UserInfo } from 'src/app/user/UserInfo';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { UserService } from 'src/app/user/user.service';

@Component({
  selector: 'app-new-user',
  templateUrl: './new-user.component.html',
  styleUrls: ['./new-user.component.css']
})
export class NewUserComponent implements OnInit {

  userList: UserInfo[] = [];
  roleList: RoleInfo[] = [];
  clinicList: ClinicInfo[] = [];

  userInfo: UserInfo = new UserInfo();
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  role: string = '';
  clinic: number = -1;

  showClinicField: boolean = false;

  constructor(private adminService: AdminService, private router: Router, private userService: UserService) { }

  ngOnInit() {
    this.getApplicationRole();
  }

  getApplicationRole() {
    this.adminService.getApplicationRole().subscribe(
      (data: any) => {
        this.roleList = data;
      }
    )
  }

  showRoleSelect() {
      if (this.role == '3' || this.role == '4') {
        this.getClinicList();
        this.showClinicField = true;
      }
      else {
        this.showClinicField = false;
      }
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
      }
    )
  }

  createUser() {
    debugger;
    this.userInfo.firstName = this.firstName;
    this.userInfo.lastName = this.lastName;
    this.userInfo.email = this.email;
    this.userInfo.role = this.role;
    if (this.clinic != -1) {
      this.userInfo.clinicId = this.clinic
    } 
    this.userService.createUser(this.userInfo).subscribe(
      (data: any) => {
        window.alert("A new user has been created");
        this.router.navigate(["/app/users"])
      }
    )
  }
}
