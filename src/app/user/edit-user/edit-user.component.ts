import { Component, OnInit, Input } from '@angular/core';
import { AdminService } from 'src/app/user/admin.service';
import { Router, ActivatedRoute } from '@angular/router';
import { RoleInfo } from '../RoleInfo';
import { UserInfo } from 'src/app/user/UserInfo';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common/role';

@Component({
  selector: 'edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css']
})
export class EditUserComponent implements OnInit {

  userList: UserInfo[] = [];
  roleList: RoleInfo[] = [];
  clinicList: ClinicInfo[] = [];

  //@Input() 
  userInfo: UserInfo = new UserInfo();

  firstName: string = '';
  lastName: string = '';
  email: string = '';
  role: string = '';
  clinic: number = -1;

  showClinicField: boolean = false;

  dropdownSettings = { 
    singleSelection: false, 
    text:"Select Countries",
    selectAllText:'Select All',
    unSelectAllText:'UnSelect All',
    enableSearchFilter: true,
    classes:"myclass custom-class"
  };         

  constructor(private adminService: AdminService, private router: Router, private userService: UserService, private route: ActivatedRoute) { }

  ngOnInit() {
    // this.userInfo.firstName = this.route.snapshot.queryParams['firstName'];
    // this.userInfo.lastName = this.route.snapshot.queryParams['lastName'];
    // this.userInfo.email = this.route.snapshot.queryParams['email'];
    // this.userInfo.role = this.route.snapshot.queryParams['role'];
    //this.userInfo.apportisUserId = this.route.snapshot.queryParams['userId'];
    if (this.route.snapshot.queryParams[""] != null) {
      this.getUser(this.route.snapshot.queryParams[""]);
    }
    this.getApplicationRole();
  }

  getUser(id: number){
    debugger;
    this.userService.getAnyUserInfo(id).subscribe(
      (data: any) => {
        debugger;
        this.userInfo.firstName = data['user']['firstName'];
        this.userInfo.lastName = data['user']['lastName'];
        this.userInfo.email = data['user']['email'];
        this.userInfo.roleId = data['user']['roleId'];
        this.userInfo.roleName = data['user']['roleName'];
        this.userInfo.apportisUserId = data['user']['apportisUserId'];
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
      if (this.userInfo.roleName == Role.ClinicAdmin || this.userInfo.roleName == Role.Clinician) {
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

  saveUser() {
    debugger;
    // this.userInfo.firstName = this.firstName;
    // this.userInfo.lastName = this.lastName;
    // this.userInfo.email = this.email;
    // this.userInfo.role = this.role;
    // if (this.clinic != -1) {
    //   this.userInfo.clinicId = this.clinic
    // } 
    this.userService.createUser(this.userInfo).subscribe(
      (data: any) => {
        this.router.navigate(["/app/user"])
      }
    )
  }
}
