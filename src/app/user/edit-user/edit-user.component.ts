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
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';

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
  title: string = this.orgSpecificPipe.transform("NewUser");

  timeZoneList: any[] = [];
  showLicenceField: boolean = false;
  isClinician: boolean = false;
  showIsClientBook: boolean = false;
  isClientAppointmentBook: boolean = false;
  showClientBook_org: boolean = false;
  userId: any;


  constructor(private adminService: AdminService, private router: Router,
    private patientService: PatientService, private userService: UserService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private route: ActivatedRoute, private notifier: NotifierService) { }

  ngOnInit() {

    this.getApplicationRole();
    this.getUserTimezone();
    this.getClientAppointmentBook();

    this.route.params.subscribe(param => {
      if (param['user-id']) {
        this.getUser(param['user-id']);
        this.userId = param['user-id'];
      }
    });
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
      this.title = this.orgSpecificPipe.transform("EditUser");
      this.isEdit = true;
    }
    else
      this.title = this.orgSpecificPipe.transform("NewUser");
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
        debugger;
        data.forEach(element => {
          element.role_name = this.orgSpecificPipe.transform(element.role_name)
        });
        this.roleList = data;
        this.roleList.sort((a, b) => a.role_name.localeCompare(b.role_name));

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
    this.isClinician = strRoleName == Role.Clinician ? true : false || strRoleName == Role.CaseManager ? true : false || strRoleName == Role.Counsellor ? true : false;
    if (strRoleName == Role.ClinicAdmin || strRoleName == Role.LocationAdmin) {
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
    else if (strRoleName == Role.Clinician || strRoleName == Role.CaseManager || strRoleName == Role.Counsellor) {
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
    else if (strRoleName == Role.Family || strRoleName == Role.Staff){
        this.adminService.getClinicList().subscribe(
        (data: any) => {
          this.clinicList = data;
          this.showClinicField = true;
          this.showTimeZoneField = false;
          this.showLicenceField = false;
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

              if (data == "") {
                this.saveUserConfirm();
              }
              else {
                this.notifier.notify('error', this.orgSpecificPipe.transform("UnmapClinicsWithMappedPatientErrorMessage") + ' ' + data + '.');

              }
            })
          }
          else {

            this.notifier.notify('error', this.orgSpecificPipe.transform("UnmapClinicsWithMappedAppointmentErrorMessage") + ' ' + clinicsdata + '.');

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
        if (data == this.orgSpecificPipe.transform("Success")) {
          this.notifier.notify('success', this.orgSpecificPipe.transform("UserInformationSavedMessage"))
          this.router.navigate(["/app/user"])
        }
        else {
          this.notifier.notify('error', this.orgSpecificPipe.transform("EmailAlreadyExists"));
        }
      });
  }
  getUserTimezone() {
    this.userService.getUserTimezone().subscribe(
      (data: any) => {
    this.timeZoneList=data;
      }
    )
  }

  getUserClinic(id: number) {
    this.adminService.getClinicInfo(id).subscribe(
      (data: any) => {

      }
    )
  }

}
