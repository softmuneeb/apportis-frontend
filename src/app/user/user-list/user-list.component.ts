import { Component, OnInit } from '@angular/core';
import { UserInfo } from '../UserInfo';
import { AdminService } from '../admin.service';
import { Router, NavigationExtras } from '@angular/router';
import { UserService } from '../user.service';
import { RoleInfo } from '../RoleInfo';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Title } from '@angular/platform-browser';
import { Role } from 'src/app/common';
declare var $: any;

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],

})
export class UserListComponent implements OnInit {

  userList: UserInfo[] = [];
  deletedUserList: UserInfo[] = [];
  firstName = '';
  lastName = '';
  role = '';
  status: string = Constants.Active;
  disColumn: boolean;
  public currentpage: any;
  public inactive_curPage: any;
  public active_curpage: any;
  public delete_curPage: any;
  app_user_role: string;
  // Check and item for delete
  deleteConfirm = false;
  itemTobeDeleted: UserInfo;
  resendInvitationConfirm = false;
  userData: any = null;
  delete_content_name: string;
  roleList: any[];
  statusList: any[] = [{ id: 3, value: 'All' }, { id: 1, value: 'Active' }, { id: 2, value: 'Inactive' }];
  showCol = true;
  isOrgAdmin = false;
  is_ActiveUserlist = true;
  nameToResentInvitation: string;
  selectAll = false;
  invitationResendList: any[] = [];
  showResendBtn = false;
  appuserid: number;
  constructor(
    private userService: UserService
    , private adminService: AdminService
    , private router: Router
    , private notifier: NotifierService
    , private orgSpecificPipe: TranslateOrgSpecificPipe
    , private titleService: Title
  ) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.orgSpecificPipe.transform('Users') + ' | ' + this.orgSpecificPipe.transform('PageTitle'));

    this.userinfo();
    this.expandCollapse();
  }

  //  To get Appuser Role
  userinfo() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.app_user_role = info.roles[0];
        this.appuserid = info.apportisUserId;
        if (this.app_user_role == Constants.Orgadmin) {
          this.isOrgAdmin = true;
        }
        this.getUserList();
        this.getApplicationRole();
      });
  }

  getUserList() {
    this.userList = [];
    this.selectAll = false;
    this.invitationResendList = [];
    if (this.role == null || this.role == undefined || this.role == '0') {
      this.role = '';
    }
    this.adminService.getUserList(this.firstName, this.lastName, this.role, this.status).subscribe(
      (data: any) => {
        if (data) {
          data.forEach(element => {
            if (element.displayName.length > 45) {
              element.displayName = element.displayName.substring(0, 45);
            }
            if (element.countryCodeValue == Constants.SouthAfricaPhoneCode) {
              element.isAfricaphoneCode = true;
            }
            else {
              element.isAfricaphoneCode = false;
            }
            const role = [];
            element.secondaryRoleList.forEach(ob => {
              ob.role_name = this.orgSpecificPipe.transform(ob.role_name);
              role.push(ob.role_name);
            });
            if (this.app_user_role != Role.SysAdmin) {
              element.secondaryRolesNamejoined = role.join(',');
            } else {
              element.secondaryRolesNamejoined = element.roleName;
            }
          });
          this.userList = data;
          this.displayColumn();
        }
      }
    );
  }

  getDeletedUserList() {
    this.adminService.getdeletedUserList(this.firstName, this.lastName, this.role, this.status).subscribe(
      (data: any) => {
        if (data) {
          data.forEach(element => {
            if (element.displayName.length > 45) {
              element.displayName = element.displayName.substring(0, 45);
            }
            if (element.countryCodeValue == Constants.SouthAfricaPhoneCode) {
              element.isAfricaphoneCode = true;
            }
            else {
              element.isAfricaphoneCode = false;
            }

            if (element.secondaryRoleList.length > 0) {
              const role = [];
              element.secondaryRoleList.forEach(ob => {
                ob.role_name = this.orgSpecificPipe.transform(ob.role_name);
                role.push(ob.role_name);
              });
              element.secondaryRolesNamejoined = role.join(',');
            }
          });
        }
        this.deletedUserList = data;
      }
    );
  }

  getApplicationRole() {
    const emptyRole = { 'role_name': Constants.All, 'application_role_id': 0 };
    this.adminService.getApplicationRole().subscribe(
      (data: any) => {
        this.roleList = data;
        this.roleList.forEach(element => {
          element.role_name = this.orgSpecificPipe.transform(element.role_name);
        });
        if (this.app_user_role != Constants.sysadmin) {
          this.roleList.push(emptyRole);
          const index = this.roleList.indexOf(emptyRole);
          this.role = this.roleList[index].application_role_id;
        } else {
          this.role = this.roleList[0].application_role_id;
        }
        this.roleList.sort((a, b) => a.role_name.localeCompare(b.role_name));
      }
    );
  }

  edit(user: UserInfo) {
    if (this.appuserid != user.apportisUserId) {
      this.router.navigate(['/app/user/edituser', user.apportisUserId]);
    }
  }

  displayColumn() {
    this.userList.length != 0 ? this.disColumn = true : this.disColumn = false;
  }

  delete() {
    this.userService.deleteUser(this.itemTobeDeleted.apportisUserId).subscribe(
      (data: any) => {
        if (data.status == Constants.Success) {
          this.notifier.notify('success', this.orgSpecificPipe.transform('UserHasBeenDeleted'));
          this.getUserList();
        } else if (data.status == Constants.Exists) {
          this.notifier.notify('error', this.orgSpecificPipe.transform('DeleteUserErrorMessageRelatedAppoinment'));
        }
        this.deleteConfirm = false;
      }
    );
  }

  confirmDelete(user: UserInfo) {
    if (this.appuserid != user.apportisUserId) {
      this.delete_content_name = '(' + user.displayName + ') ?';
      this.deleteConfirm = true;
      this.itemTobeDeleted = user;
    }
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  resendInvitation() {
    this.resendInvitationConfirm = true;
  }

  cancelResend() {
    this.resendInvitationConfirm = false;
  }

  resend() {
    this.userService.resendMultipleInvitation(this.invitationResendList).subscribe(
      (data: any) => {
        this.userList.forEach(element => {
          element.checked = false;
        });
        if (data.status) {
          this.notifier.notify('success', this.orgSpecificPipe.transform('InvitationResendSuccessMessage'));
        }
        this.resendInvitationConfirm = false;
        this.selectAll = false;
        this.invitationResendList = [];
      }
    );
  }

  expandCollapse() {
    $(document).ready(function () {
      $('#leftslide').click(function () {
        $('#navInfo').css('width', '25%');
        $('#navInfo').css('height', '99%');
        $('#videoInfo').css('width', '75%');
        $('#leftslide').hide();
        $('#rowbody').css('display', 'block');
        $('#rowheader').css('display', 'block');
      });
      $('#rightslide').click(function () {
        $('#navInfo').css('width', '0%');
        $('#videoInfo').css('width', '100%');
        $('#leftslide').show();
        $('#rowheader').css('display', 'none');
        $('#rowbody').css('display', 'none');
      });
    });
  }

  onClickRight() {
    this.showCol = !this.showCol;
  }

  activateUser(event) {
    this.userService.activateUser(event.apportisUserId).subscribe(
      (data: any) => {
        if (data == Constants.Success) {
          this.notifier.notify('success', this.orgSpecificPipe.transform('UserActivated'));
          this.getDeletedUserList();
        } else {
          this.notifier.notify('error', this.orgSpecificPipe.transform('UserActivationfailed'));
        }
      });
  }

  onClick(tabName) {
    if (tabName == Constants.Active) {
      this.showResendBtn = false;
      this.status = tabName;
      this.getUserList();
    } else if (tabName == Constants.Inactive) {
      this.showResendBtn = true;
      this.status = tabName;
      this.getUserList();
    } else if (tabName == Constants.Deleted) {
      this.showResendBtn = false;
      this.status = null;
      this.getDeletedUserList();
    }
  }

  filterUserList() {
    if (this.status == Constants.Active || this.status == Constants.Inactive) {
      this.getUserList();
    } else {
      this.getDeletedUserList();
    }
  }

  checkBoxClick(data) {
    let totalSelected = 0;
    this.userList.forEach(element => {
      if (element.checked) {
        totalSelected++;
      }
    });
    this.selectAll = totalSelected === this.userList.length;
    this.invitationResendList = this.userList.filter(obj => obj.checked == true);
    return true;
  }

  onSelectAll() {
    this.selectAll = !this.selectAll;
    this.userList.forEach(element => {
      element.checked = this.selectAll;
    });
    this.invitationResendList = this.userList.filter(obj => obj.checked == true);
  }
}
