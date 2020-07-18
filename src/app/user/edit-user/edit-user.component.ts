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
import { PatientService } from 'src/app/patient/patient.service';
import { Constants } from 'src/app/app.constants';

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
  isEdit: boolean = false;

  //@Input() 
  userInfo: UserInfo = new UserInfo();

  showClinicField: boolean = false;
  showTimeZoneField: boolean = false;
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  title: string = "New User";

  timeZoneList: any = [];
  showLicenceField: boolean = false;
  isClinician: boolean = false;
  showIsClientBook: boolean = false;
  isClientAppointmentBook: boolean = false;
  showClientBook_org: boolean = false;
  userId: any;
  ClientLabel: string = Constants.Client;
  ClinicianLabel: string = Constants.Clinician;


  constructor(private adminService: AdminService, private router: Router,
    private patientService: PatientService, private userService: UserService, private route: ActivatedRoute, private notifier: NotifierService) { }

  ngOnInit() {
    this.getOrgisCAAorNot();
    if (this.route.snapshot.queryParams[""] != null) {
      this.getUser(this.route.snapshot.queryParams[""]);
      this.userId = this.route.snapshot.queryParams[""];
    }
    this.getApplicationRole();
    this.getUserTimezone();
    this.getClientAppointmentBook();
  }

  public getOrgisCAAorNot() {

    if (this.userService.CurrentUser) {

      if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
        this.ClientLabel = Constants.Participants;
        this.ClinicianLabel = Constants.CaseManager;

      }
    }
    else {
      let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
            this.ClientLabel = Constants.Participants;
            this.ClinicianLabel = Constants.CaseManager;

          }
          userLoaded.unsubscribe();
        }
      })
    }
  }

  getClientAppointmentBook() {
    this.adminService.getClientAppointmentBook().subscribe(
      (data: any) => {
        if (data && data.isClientAppointmentBook == true) {
          this.isClientAppointmentBook = true;
          this.showClientBook_org = true;
        }
      }
    )
  }


  getUser(id: number) {
    if (id > 0) {
      this.title = "Edit User";
      this.isEdit = true;
    }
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
        this.userInfo.timeZone = data['user']['timeZone'];
        this.userInfo.license = data['user']['license'];
        this.isClientAppointmentBook = data['user']['isClientAppointmentBook'];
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
      this.showLicenceField = false;
      return;
    }
    let strRoleName: string = "";
    for (let i = 0; i < this.roleList.length; i++) {
      if (this.roleList[i].application_role_id == this.userInfo.roleId.toString()) {
        strRoleName = this.roleList[i].role_name;
        break;
      }
    }
    this.isClinician = strRoleName == this.ClinicianLabel ? true : false;

    if (strRoleName == Role.ClinicAdmin) {
      this.isClientAppointmentBook = false;
      this.adminService.getClinicList().subscribe(
        (data: any) => {
          this.clinicList = data;
          let filter = this.clinicList.filter(obj => (obj.isClientAppointmentBook == true));
          if (filter.length) {
            this.showIsClientBook = true;
          }
          this.showClinicField = true;
          this.showTimeZoneField = false;
          this.showLicenceField = false;
        }
      );
    }
    else if (strRoleName == this.ClinicianLabel) {
      this.adminService.getClinicList().subscribe(
        (data: any) => {
          this.clinicList = data;
          let filter = this.clinicList.filter(obj => (obj.isClientAppointmentBook == true));
          if (filter.length) {
            this.showIsClientBook = true;
          }
          this.showClinicField = true;
          this.showTimeZoneField = true;
          this.showLicenceField = true;
        }
      );
    }
    else {
      this.showClinicField = false;
      this.showTimeZoneField = false;
      this.showLicenceField = false;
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
    if (this.isClinician == true) {
      this.userInfo.isClientAppointmentBook = this.isClientAppointmentBook;
    }

    if (this.userId > 0) {
      if (this.isClinician) {
        this.patientService.CheckUnmappedClinicswithAppointments(this.userId, this.userInfo.clinics).subscribe((clinicsdata: any) => {
          if (clinicsdata == "") {
            this.userService.checkUnmappedClinicianWithPatient(this.userId, this.userInfo.clinics).subscribe((data: any) => {
            
              if(data == ""){
                this.saveUserConfirm();
              }
              else{
                this.notifier.notify('error', 'You can not unmap the clinics since there are patients associated with ' + data + '.');

              }
            })
          }
          else {

            this.notifier.notify('error', 'You can not unmap the clinics since there are appointment scheduled  for ' + clinicsdata + '.');

          }

        });
      }
      else {
        this.saveUserConfirm();
      }
    }

    else {
      this.saveUserConfirm();

    }

  }
  saveUserConfirm() {
    this.userService.createUser(this.userInfo).subscribe(
      (data: any) => {
        if (data == "success") {
          this.notifier.notify('success', 'User Information has been saved!')
          this.router.navigate(["/app/user"])
        }
        else {
          this.notifier.notify('error', 'Email address already exists, please use a different email.');
        }
      });
  }
  getUserTimezone() {
    this.userService.getUserTimezone().subscribe(
      (data: any) => {
        data = Object.entries(data);
        for (let timezone of data) {
          this.timeZoneList.push({ "fullName": timezone[0], "abbreviation": timezone[1][0] });
        }
      }
    )
  }

  getUserClinic(id: number) {
    this.adminService.getClinicInfo(id).subscribe(
      (data: any) => {

      }
    )
  }


  // setPosition(position) {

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
  //         
  //         this.notifier.notify('error', 'Please provide a unique email id!');
  //       }
  //     }
  //   )
  // }
}
