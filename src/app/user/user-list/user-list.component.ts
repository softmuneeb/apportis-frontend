import { Component, OnInit } from '@angular/core';
import { UserInfo } from '../UserInfo';
import { AdminService } from '../admin.service';
import { Router, NavigationExtras } from '@angular/router';
import { UserService } from '../user.service';
import { RoleInfo } from '../RoleInfo';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {

  displayedColumns: string[] = ['name', 'email', 'role', 'status', 'action'];
  
  userList: UserInfo[] = [];
  roleList: RoleInfo[] = [];
  
  firstName: string = '';
  lastName: string = '';
  role: string = '';

  disColumn: boolean;

  //Check and item for delete
  deleteConfirm: boolean = false;
  itemTobeDeleted: UserInfo;
  
  constructor(
    private userService: UserService
    , private adminService: AdminService
    , private router: Router
    , private notifier: NotifierService) { }

  ngOnInit() {
    this.getUserList();
    this.getApplicationRole();
  }

  getUserList() {
    if (this.role == null || this.role == undefined){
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
    var emptyRole: RoleInfo = new RoleInfo();
    emptyRole.application_role_id = "";
    emptyRole.role_name = "All";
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
        "": user.apportisUserId,
      }
    }
    this.router.navigate(["/app/user/edituser"], params);
  }

  displayColumn() {
    this.userList.length != 0 ? this.disColumn = true : this.disColumn = false; 
  }

  delete() {
    this.userService.deleteUser(this.itemTobeDeleted.apportisUserId).subscribe(
      (data: any) => {
        this.getUserList();
        this.notifier.notify('success', 'Announcement has been deleted')
        this.deleteConfirm = false;
      }
    )
  }

  confirmDelete(user: UserInfo) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = user;
  }

  cancelDelete(){
    this.deleteConfirm = false;
  }
}
