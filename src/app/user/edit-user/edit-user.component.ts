import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { AdminService } from 'src/app/user/admin.service';
import { Router, ActivatedRoute } from '@angular/router';
import { RoleInfo } from '../RoleInfo';
import { UserInfo } from 'src/app/user/UserInfo';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common/role';
import { MultiSelectDropdownComponent } from 'src/app/common/multi-select-dropdown/multi-select-dropdown.component';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { NotifierService } from "angular-notifier";

@Component({
  selector: 'edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css']
})
export class EditUserComponent implements OnInit {

  //  @ViewChild('clinics')
  // private objClients: MultiSelectDropdownComponent;

  userList: UserInfo[] = [];
  roleList: RoleInfo[] = [];
  clinicList: ClinicInfo[] = [];

  //@Input() 
  userInfo: UserInfo = new UserInfo();

  showClinicField: boolean = false;
  showTimeZoneField: boolean = false;
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  title: string = "New User";

  // timeZoneList = [
  //   {'abbreviation' : "PST8PDT", 'fullName' : "Pacific Time Zone"},
  //   {'abbreviation' : "MST7MDT", 'fullName' : "Mountain Time Zone"},
  //   {'abbreviation' : "CST6CDT", 'fullName' : "Central Time Zone"},
  //   {'abbreviation' : "EST", 'fullName' : "Eastern Time Zone"},
  //   {'abbreviation' : "HST", 'fullName' : "Hawaii Time Zone"},
  //   {'abbreviation' : "US/Alaska", 'fullName' : "Alaska Time Zone"}
  // ];

  timezoneList: any = [];

  constructor(private adminService: AdminService, private router: Router, private userService: UserService, private route: ActivatedRoute, private notifier: NotifierService) { }

  ngOnInit() {
    if (this.route.snapshot.queryParams[""] != null) {
      this.getUser(this.route.snapshot.queryParams[""]);
    }
    this.getApplicationRole();
    this.getUserTimezone();
  }


  getUser(id: number) {
    if (id > 0)
      this.title = "Edit User";
    else
      this.title = "New User";
    this.userService.getAnyUserInfo(id).subscribe(
      (data: any) => {
        this.userInfo.firstName = data['user']['firstName'];
        this.userInfo.lastName = data['user']['lastName'];
        this.userInfo.email = data['user']['email'];
        this.userInfo.roleId = data['user']['roleId'];
        this.userInfo.roleName = data['user']['roleName'];
        this.userInfo.apportisUserId = data['user']['apportisUserId'];
        this.userInfo.clinics = data['user']['clinics'];
        this.showRoleSelect();
      }
    )
  }

  getApplicationRole() {
    this.adminService.getApplicationRole().subscribe(
      (data: any) => {
        this.roleList = data;
      }
    )
  }

  showRoleSelect() {
    if (this.userInfo.roleId === undefined || this.userInfo.roleId === null) {
      this.showClinicField = false;
      this.showTimeZoneField = false;
      return;
    }
    let strRoleName: string = "";
    for (let i = 0; i < this.roleList.length; i++) {
      if (this.roleList[i].application_role_id == this.userInfo.roleId.toString()) {
        strRoleName = this.roleList[i].role_name;
        break;
      }
    }
    if (strRoleName == Role.ClinicAdmin ) {
      this.adminService.getClinicList().subscribe(
        (data: any) => {
          this.clinicList = data;
          this.showClinicField = true;
          this.showTimeZoneField = false;
        }
      );
    }
    else if (strRoleName == Role.Clinician) {
      this.adminService.getClinicList().subscribe(
        (data: any) => {
          this.clinicList = data;
          this.showClinicField = true;
          this.showTimeZoneField = true;
        }
      );
    }
    else {
      this.showClinicField = false;
      this.showTimeZoneField = false;
    }
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
      }
    )
  }

  saveUser() {
    this.userService.createUser(this.userInfo).subscribe(
      (data: any) => {
        if (data == "success") {
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('success', 'User Information has been saved!')
          this.router.navigate(["/app/user"])
        }
        if (data == "exists") {
          this.notifier.getConfig().behaviour.autoHide = false;
          this.notifier.notify('error', 'Please provide a unique email id!');
        }
      }
    )
  }

  getUserTimezone() {
    this.userService.getUserTimezone().subscribe(
      (data: any) => {
        debugger;
        data = Object.entries(data);
        for (let timezone of data) {
          debugger;
          this.timezoneList.push({"fullName": timezone[0], "abbreviation": timezone[1]});
        }
        debugger;
      }
    )
  }


  // setPosition(position) {
  //   debugger;
  //   let addressInfo = new AddressInfo();
  //   addressInfo.latitude = position.coords.latitude;
  //   addressInfo.longitude = position.coords.longitude;
  //   this.userInfo.address = addressInfo;

  //   this.userService.createUser(this.userInfo).subscribe(
  //     (data: any) => {
  //       if (data == "success") {
  //         this.notifier.getConfig().behaviour.autoHide = 5000;
  //         this.notifier.notify('success', 'User Information has been saved!')
  //         this.router.navigate(["/app/user"])
  //       }
  //       if (data == "exists") {
  //         this.notifier.getConfig().behaviour.autoHide = false;
  //         this.notifier.notify('error', 'Please provide a unique email id!');
  //       }
  //     }
  //   )
  // }
}
