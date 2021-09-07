import { Component, OnInit } from '@angular/core';
import { AdminService } from 'src/app/user/admin.service';
import { Router, ActivatedRoute } from '@angular/router';
import { RoleInfo } from '../RoleInfo';
import { UserInfo } from 'src/app/user/UserInfo';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common/role';
import { NotifierService } from 'angular-notifier';
import { PatientService } from 'src/app/patient/patient.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Constants } from 'src/app/app.constants';
import { Title } from '@angular/platform-browser';
import { TelPipe } from 'src/app/common/pipes/tel.pipe';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css']
})
export class EditUserComponent implements OnInit {

  userList: UserInfo[] = [];
  roleList: RoleInfo[] = [];
  clinicList: ClinicInfo[] = [];
  isEdit = false;
  userInfo: UserInfo = new UserInfo();
  showClinicField = false;
  showTimeZoneField = false;
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  title: string = this.orgSpecificPipe.transform('NewUser');
  timeZoneList: any[] = [];
  showLicenceField = false;
  isClinician = false;
  showIsClientBook = false;
  isClientAppointmentBook = false;
  showClientBook_org = false;
  userId: any = 0;
  isSocialWorker = false;
  filterRoleList: RoleInfo[] = [];
  orgAdminRoleId: number;
  ClinicianRoleId: number;
  socialWorkerRoleId: number;
  clinicAdminRoleID: number;
  isSystemAdmin = false;
  StudentName: string = this.orgSpecificPipe.transform('Client');
  showStudentTextbox = false;
  userNameBtnLabel: string = this.orgSpecificPipe.transform('VerifyAvailability');
  countryPhCodeList: any[] = [];
  btnColorFlag: string = Constants.VerifyUserName;
  isShowBtn = false;
  africaphoneCode: any;
  maxLen = 12;
  phonePattern :string;
  IsAfricaPhonecode = false;
  constructor(private adminService: AdminService, private router: Router, private tel: TelPipe,
    private patientService: PatientService, private userService: UserService,
    private orgSpecificPipe: TranslateOrgSpecificPipe, private titleService: Title,
    private route: ActivatedRoute, private notifier: NotifierService) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.orgSpecificPipe.transform('Users') + ' | ' + this.orgSpecificPipe.transform('PageTitle'));
    this.getCountryCodeList();
    this.getApplicationRole();
    this.getUserTimezone();
    this.getClientAppointmentBook();
  }

  getClientAppointmentBook() {
    this.adminService.getClientAppointmentBook().subscribe(
      (data: any) => {
        if (data && data.isClientAppointmentBook == true) {
          this.isClientAppointmentBook = true;
          this.showClientBook_org = true;
        }
      }
    );
  }

  getUser(id: number) {
    if (id > 0) {
      this.title = this.orgSpecificPipe.transform('EditUser');
      this.isEdit = true;
    } else {
      this.title = this.orgSpecificPipe.transform('NewUser');
    }
    this.userService.getAnyUserInfo(id).subscribe(
      (data: any) => {
        if ((data['user']['roleName']) == Role.Patient) {
          this.showStudentTextbox = true;
          this.roleList = this.roleList.filter(obj => (obj.role_name ==
            this.orgSpecificPipe.transform(Role.Clinician) || obj.role_name ==
            this.orgSpecificPipe.transform(Role.CaseManager)));
        } else {
          this.showStudentTextbox = false;
        }
        this.userInfo.firstName = data['user']['firstName'];
        this.userInfo.lastName = data['user']['lastName'];
        this.userInfo.userName = data['user']['userName'];
        this.userInfo.email = data['user']['email'];
        let isAfricancode = false;
        if (data['user']['countryCodeId']) {
          this.userInfo.countryCodeId = data['user']['countryCodeId'];
          if (this.africaphoneCode == this.userInfo.countryCodeId) {
            isAfricancode = true;
          }
          else {
            isAfricancode = false;
          }
        }
        this.userInfo.phone = this.tel.transform(data['user']['phone'], isAfricancode);


        this.userInfo.roleId = data['user']['roleId'];
        this.userInfo.roleName = data['user']['roleName'];
        this.userInfo.apportisUserId = data['user']['apportisUserId'];
        this.userInfo.clinics = data['user']['clinics'];
        this.userInfo.timeZone = data['user']['timeZone'];
        this.userInfo.license = data['user']['license'];
        this.isClientAppointmentBook = data['user']['isClientAppointmentBook'];
        this.userInfo.secondaryRoles = data['user']['secondaryRoles'];
        this.showRoleSelect();
        this.onChange(this.userInfo.secondaryRoles);
      }
    );
  }

  getApplicationRole() {
    this.adminService.getApplicationRole().subscribe(
      (data: any) => {
        const OrgAdmin_details = data.filter(obj => (obj.role_name == Role.OrgAdmin));
        this.orgAdminRoleId = OrgAdmin_details.length > 0 ? OrgAdmin_details[0].application_role_id : 0;
        const clinician_details = data.filter(obj => (obj.role_name == Role.Clinician || obj.role_name == Role.CaseManager));
        this.ClinicianRoleId = clinician_details.length > 0 ? clinician_details[0].application_role_id : 0;
        const clinicAdminDetails = data.filter(obj => (obj.role_name == Role.ClinicAdmin));
        this.clinicAdminRoleID = clinicAdminDetails.length > 0 ? clinicAdminDetails[0].application_role_id : 0;
        const swRoledetails = data.filter(obj => (obj.role_name == Role.SocialWorker));
        this.socialWorkerRoleId = swRoledetails.length > 0 ? swRoledetails[0].application_role_id : 0;
        data.forEach(element => {
          element.role_name = this.orgSpecificPipe.transform(element.role_name);
          if (element.role_name == Role.SysAdmin) {
            this.isSystemAdmin = true;
          }
        });
        this.roleList = data;
        this.roleList.sort((a, b) => a.role_name.localeCompare(b.role_name));
        this.route.params.subscribe(param => {
          if (param['user-id']) {
            this.getUser(param['user-id']);
            this.userId = param['user-id'];
          } else {
            this.isShowBtn = true;
          }
        });
      }
    );
  }

  showRoleSelect() {
    if (this.userInfo.roleId > 0 && this.userInfo.roleId != undefined) {
      this.filterRoleList = this.roleList.filter(obj => (obj.application_role_id != this.userInfo.roleId.toString()));
    }
    if (this.userInfo.roleId === undefined || this.userInfo.roleId === null) {
      this.showClinicField = false;
      this.showTimeZoneField = false;
      this.showLicenceField = false;
      return;
    }
    let strRoleName = '';
    for (let i = 0; i < this.roleList.length; i++) {
      if (this.roleList[i].application_role_id == this.userInfo.roleId.toString()) {
        strRoleName = this.roleList[i].role_name;
        break;
      }
    }

    this.isClinician = strRoleName == this.orgSpecificPipe.transform(Role.Clinician) ? true : false;
    this.isSocialWorker = strRoleName == Role.SocialWorker ? true : false;
    const a = this.orgSpecificPipe.transform(Role.Clinician);
    if (strRoleName == this.orgSpecificPipe.transform(Role.ClinicAdmin)) {
      this.isClientAppointmentBook = false;
      this.adminService.getClinicList().subscribe(
        (data: any) => {
          this.clinicList = data;
          const filter = this.clinicList.filter(obj => (obj.isClientAppointmentBook == true));
          if (filter.length) {
            this.showIsClientBook = true;
          }
          this.showClinicField = true;
          this.showTimeZoneField = false;
          this.showLicenceField = false;
        }
      );
    } else if (strRoleName == this.orgSpecificPipe.transform(Role.Clinician) ||
      strRoleName == this.orgSpecificPipe.transform(Role.SocialWorker)) {
      this.adminService.getClinicList().subscribe(
        (data: any) => {
          this.clinicList = data;
          const filter = this.clinicList.filter(obj => (obj.isClientAppointmentBook == true));
          if (filter.length) {
            this.showIsClientBook = true;
          }
          this.showClinicField = true;
          this.showTimeZoneField = true;
          this.showLicenceField = true;
        }
      );
    } else if (strRoleName == Role.Family || strRoleName == Role.Staff) {
      this.adminService.getClinicList().subscribe(
        (data: any) => {
          this.clinicList = data;
          this.showClinicField = true;
          this.showTimeZoneField = false;
          this.showLicenceField = false;
        }
      );
    } else {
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
    );
  }


  saveUser() {
    if (this.userInfo.userName.trim().length > 0) {
      this.userInfo.userName = this.userInfo.userName.trim();
      if (this.isClinician == true || this.isSocialWorker == true) {
        this.userInfo.isClientAppointmentBook = this.isClientAppointmentBook;
      }
      if (this.userInfo.phone != null && this.userInfo.phone != undefined) {
        let ph = this.userInfo.phone;
        ph = ph.split('-').join('');
        this.userInfo.phone = ph;
      }
      if (this.userId > 0) {
        if (this.isClinician || this.isSocialWorker) {
          this.patientService.CheckUnmappedClinicswithAppointments(this.userId, this.userInfo.clinics).subscribe((clinicsdata: any) => {
            if (clinicsdata == '') {
              this.userService.checkUnmappedClinicianWithPatient(this.userId, this.userInfo.clinics).subscribe((data: any) => {
                if (data == '') {
                  this.saveUserConfirm();
                } else {
                  this.notifier.notify('error', this.orgSpecificPipe.transform('UnmapClinicsWithMappedPatientErrorMessage') + ' ' + data + '');
                }
              });
            } else {
              this.notifier.notify('error', this.orgSpecificPipe.transform('UnmapClinicsWithMappedAppointmentErrorMessage') + ' '
                + clinicsdata + '');
            }
          });
        } else {
          this.saveUserConfirm();
        }
      } else {
        this.saveUserConfirm();
      }
    }

  }

  saveUserConfirm() {
    this.userService.createUser(this.userInfo).subscribe(
      (data: any) => {
        if (data == this.orgSpecificPipe.transform('Success')) {
          this.notifier.notify('success', this.orgSpecificPipe.transform('UserInformationSavedMessage'));
          this.router.navigate(['/app/user']);
        } else {
          this.notifier.notify('error', this.orgSpecificPipe.transform('UsernameAlreadyExists'));
        }
      });
  }

  getUserTimezone() {
    this.userService.getUserTimezone().subscribe(
      (data: any) => {
        this.timeZoneList = data;
      }
    );
  }

  getUserClinic(id: number) {
    this.adminService.getClinicInfo(id).subscribe(
      (data: any) => {
      }
    );
  }

  onChange(event) {
    if (event.length > 0) {
      this.adminService.getClinicList().subscribe(
        (data: any) => {
          this.clinicList = data;
          event.forEach(obj => {
            if (this.clinicAdminRoleID == obj) {
              // if(!this.isClientAppointmentBook)
              // this.isClientAppointmentBook = false;
              this.showClinicField = true;
            } else if (this.ClinicianRoleId == obj || this.socialWorkerRoleId == obj) {
              this.isClinician = true;
              this.isSocialWorker = true;
              const filter = this.clinicList.filter(filt => (filt.isClientAppointmentBook == true));
              if (filter.length) {
                this.showIsClientBook = true;
              }
              this.showClinicField = true;
              this.showTimeZoneField = true;
            } else if (this.orgAdminRoleId != obj) {
              this.showClinicField = true;
            }
          });
        });
    } else {
      if (this.userInfo.roleId == this.orgAdminRoleId) {
        this.showClinicField = false;
      }
      if (this.userInfo.roleId != this.ClinicianRoleId && this.userInfo.roleId != this.socialWorkerRoleId) {
        this.showTimeZoneField = false;
        this.showIsClientBook = false;
      }
    }
  }

  onVerifyUsername() {
    if (this.userInfo.userName && this.userInfo.userName.trim() != '') {
      this.userService.verifyUserName(this.userInfo.userName.trim()).subscribe((data: any) => {
        if (data == true) {
          this.userNameBtnLabel = this.orgSpecificPipe.transform('InvalidUsername');
          this.btnColorFlag = Constants.InvalidUserName;
        } else {
          this.userNameBtnLabel = this.orgSpecificPipe.transform('ValidUserName');
          this.btnColorFlag = Constants.ValidUserName;
        }
      });
    }
  }


  getCountryCodeList() {
    this.userService.getCountryCodeList().subscribe((data: any) => {
      if (data.length) {
        this.countryPhCodeList = data;
        const found = data.find(ele => ele.value == Constants.SouthAfricaPhoneCode);
        this.africaphoneCode = found.codeId;
        this.userInfo.countryCodeId = data[0].codeId;
      }
    });
  }

  onSuggestUsername() {
    if (this.userInfo.firstName && this.userInfo.firstName.trim() != '' && this.userInfo.lastName && this.userInfo.lastName.trim() != '') {
      this.userService.getSuggestedUsername(this.userInfo.firstName.trim(), this.userInfo.lastName.trim()).subscribe((data: any) => {
        this.userInfo.userName = data.username;
      });
    }
  }

  onUsernameChange(value) {
    this.btnColorFlag = Constants.VerifyUserName;
    this.userNameBtnLabel = this.orgSpecificPipe.transform('VerifyAvailability');
    this.userInfo.userName = value.replace(/\s/g, '');
  }

  phoneFormatChange(event: any) {
    const a = this.tel.transform(event, this.IsAfricaPhonecode);
    return a;
  }
  codeChange(event) {
    this.userInfo.phone = '';
    if (this.africaphoneCode == event) {
      this.IsAfricaPhonecode = true
      this.maxLen = 9;
      this.phonePattern = '[0-9]{9}';
    }
    else {
      this.IsAfricaPhonecode = false;
      this.maxLen = 12;
      this.phonePattern ='[0-9]{3}-[0-9]{3}-[0-9]{4}';
    }


  }

}

