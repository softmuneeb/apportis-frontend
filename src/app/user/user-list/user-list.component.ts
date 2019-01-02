import { Component, OnInit } from '@angular/core';
import { UserInfo } from '../UserInfo';
import { AdminService } from '../admin.service';
import { Router, NavigationExtras } from '@angular/router';
import { UserService } from '../user.service';
import { RoleInfo } from '../RoleInfo';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  
  userList: UserInfo[] = [];
  roleList: RoleInfo[] = [];
  
  firstName: string = '';
  lastName: string = '';
  role: string = '';
  
  constructor(private userService: UserService, private adminService: AdminService, private router: Router) { }

  ngOnInit() {
    this.getApplicationRole();
  }

  getUserList() {
    debugger;
    this.adminService.getUserList(this.firstName, this.lastName, this.role).subscribe(
      (data: any) => {
        debugger;
        this.userList = data;
      }
    )
  }

  getApplicationRole() {
    var emptyRole: RoleInfo = new RoleInfo();
    emptyRole.application_role_id = "";
    emptyRole.role_name = "";
    this.adminService.getApplicationRole().subscribe(
      (data: any) => {
        this.roleList = data;
        this.roleList.push(emptyRole);
      }
    )
  }

  edit(user: UserInfo) {
    let params:NavigationExtras = {
      queryParams: {
        "userId": user.apportisUserId,
        "firstName": user.firstName,
        "lastName": user.lastName,
        "email": user.email,
        "role": user.role,
      }
    }
    this.router.navigate(["/app/users/edituser"], params);
    debugger;
  }
}
