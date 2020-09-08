import { Component, OnInit } from '@angular/core';
import { UserInfo } from '../UserInfo';
import { AdminService } from '../admin.service';
import { Router, NavigationExtras } from '@angular/router';
import { UserService } from '../user.service';
import { RoleInfo } from '../RoleInfo';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Role } from 'src/app/common';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],

})
export class UserListComponent implements OnInit {


  userList: UserInfo[] = [];
  // roleList: RoleInfo[] = [];

  firstName: string = '';
  lastName: string = '';
  role: string = '';

  disColumn: boolean;

  app_user_role: string;
  //Check and item for delete
  deleteConfirm: boolean = false;
  itemTobeDeleted: UserInfo;
  resendInvitationConfirm: boolean = false;
  userData: any = null;
  roleList :any[];
  constructor(
    private userService: UserService
    , private adminService: AdminService
    , private router: Router
    , private notifier: NotifierService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
  ) { }

  ngOnInit() {
    this.userinfo();
    this.getUserList();
  }
  //  To get Appuser Role
  userinfo() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.app_user_role = info.roles[0];
        this.getApplicationRole();
      });
  }


  getUserList() {
    debugger;
    if (this.role == null || this.role == undefined || this.role == '0') {
      this.role = '';
    }
    this.adminService.getUserList(this.firstName, this.lastName, this.role).subscribe(
      (data: any) => {
        this.userList = data;
        this.displayColumn();
      }
    )
  }

  getApplicationRole() {
    var emptyRole =    { 'role_name':Constants.All, 'application_role_id': 0 };
 
    this.adminService.getApplicationRole().subscribe(
      (data: any) => {
                this.roleList = data;
                console.log("data",data);
        this.roleList.forEach(element => {
          element.role_name = this.orgSpecificPipe.transform(element.role_name)
      });
        if (this.app_user_role != Constants.sysadmin) {
          this.roleList.push(emptyRole);
          debugger;
          var index = this.roleList.indexOf(emptyRole)

          this.role = this.roleList[index].application_role_id;
        }
        else {
          this.role = this.roleList[0].application_role_id;
        }


      

  


      }
    );
  }

  edit(user: UserInfo) {
    this.router.navigate(["/app/user/edituser",user.apportisUserId]);
  }

  displayColumn() {
    this.userList.length != 0 ? this.disColumn = true : this.disColumn = false;
  }

  delete() {
    this.userService.deleteUser(this.itemTobeDeleted.apportisUserId).subscribe(
      (data: any) => {
        if (data.status == Constants.Success) {
          debugger;
          this.notifier.notify('success', this.orgSpecificPipe.transform("UserHasBeenDeleted"));
          this.getUserList();

        }
        else if (data.status == Constants.Exists) {
          this.notifier.notify('error', this.orgSpecificPipe.transform("DeleteUserErrorMessageRelatedAppoinment"))

        }
        this.deleteConfirm = false;
      }
    )
  }

  confirmDelete(user: UserInfo) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = user;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  resendInvitation(data) {
    this.resendInvitationConfirm = true;
    this.userData = data;
  }

  cancelResend() {
    this.resendInvitationConfirm = false;
  }

  resend() {

    this.userService.resendInvitation(this.userData).subscribe(
      (data: any) => {
        this.getUserList();
        if (data.status) {
          this.notifier.notify('success', this.orgSpecificPipe.transform("InvitationResendSuccessMessage"))

        }
        this.resendInvitationConfirm = false;
      }
    )
  }
}
