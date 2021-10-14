import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/user/user.service';
import { AdminService } from 'src/app/user/admin.service';
import { Role } from 'src/app/common';
import { UserInfo } from 'src/app/user/UserInfo';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { PatientService } from '../patient.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { NotifierService } from 'angular-notifier';
import { OrgService } from 'src/app/organization/org.service';
import { Constants } from 'src/app/app.constants';
import { DatePipe } from '@angular/common';
import { TelPipe } from 'src/app/common/pipes/tel.pipe';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Title } from '@angular/platform-browser';
import { RoleInfo } from 'src/app/user/RoleInfo';

@Component({
    selector: 'app-patient',
    templateUrl: './patient.component.html',
    styleUrls: ['./patient.component.css'],

})
export class PatientComponent implements OnInit {
    public isOrgAdmin = true;
    public userInfo: UserInfo = new UserInfo();
    public addressInfo: AddressInfo = new AddressInfo();
    public userId: number;
    public clinicList: ClinicInfo[];
    public userClinics: number[];
    submitted = false;
    public allClinicianList: any = [];
    public clinicianList: any = [];
    age = 0;
    firstAddress: any = null;
    secondAddress: any = null;
    city: any = null;
    zip: any = null;
    state: any = null;
    dob: any;
    public appuserId: number;
    timeZoneList: any[] = [];
    // for app user details
    appUserdata: any = [];
    tempSw: any = [];
    role: string;
    isEnableClientMap = true;
    ClientLabel: string = Constants.Client;
    ClinicianLabel: string = Constants.Clinician;
    heading: string = this.translateOrgSpecific.transform('NewClient');
    familyRelationList: any = [];
    emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    orgDetails: any;
    isAllowMultipleLocation = false;
    isAllowMultipleClinician = false;
    isSocialWorkerMapped = false;
    numberOfSocialWorkers: string;
    socialWorkerList: any[] = [];
    isUniversitySchool = false;
    roleList: RoleInfo[] = [];
    userNameBtnLabel: string;
    countryPhCodeList: any[] = [];
    btnColorFlag: string = Constants.VerifyUserName;
    isShowBtn = false;
    isCaseManagement = false;
    ageAdded = true;
    maxLen = 12;
    phonePattern = '[0-9]{3}-[0-9]{3}-[0-9]{4}';
    IsAfricaPhonecode = false;
    africaphoneCode: any;

    constructor(private userService: UserService
        , private adminService: AdminService
        , private patientService: PatientService
        , private router: Router
        , private route: ActivatedRoute
        , private orgService: OrgService
        , public datepipe: DatePipe
        , private notifier: NotifierService
        , private tel: TelPipe
        , private translateOrgSpecific: TranslateOrgSpecificPipe
        , private titleService: Title) { }

    ngOnInit(): void {
        // set title
        this.titleService.setTitle(this.translateOrgSpecific.transform('Clients') + ' | '
         + this.translateOrgSpecific.transform('PageTitle'));
        this.userNameBtnLabel = this.translateOrgSpecific.transform('VerifyAvailability');
        this.getCountryCodeList();
        this.getOrganisationDetails();
        this.getApplicationRole();
        this.userId = 0;
        this.userService.getUserInfo().subscribe((info: any) => {
            if (info) {
                this.isEnableClientMap = info.isEnableClientMap;
                this.role = info.roles[0];
                this.appuserId = info.apportisUserId;
                this.isCaseManagement = info.isCaseManagement;
                if (info.isCaseManagement) {
                    this.ageAdded = false;
                } else {
                    this.ageAdded = true;
                }
            }
        });
        this.route.params.subscribe(param => {
            if (param['id']) {
                this.heading = this.translateOrgSpecific.transform('EditClient');
                this.userId = +param['id'];
                this.userService.getUserTimezone().subscribe(
                    (zone: any) => {
                        this.timeZoneList = zone;
                        this.adminService.getApplicationRole().subscribe(
                            (data: any) => {
                                data = data.filter(obj => obj.role_name == Role.Clinician);
                                data.forEach(element => {
                                    element.role_name = this.translateOrgSpecific.transform(element.role_name);
                                });
                                const noneData = { role_name: 'None', application_role_id: -1 };
                                data.push(noneData);
                                this.roleList = data;
                                this.getPatientInfo();
                            });
                    }
                );
            } else {
                this.isShowBtn = true;
                this.getUserTimezone();
            }
        });
        this.getClinicList();
        this.showClinics();
    }

    getSocialWorkersList(clinics) {
        this.patientService.getSocialWorkersList(clinics).subscribe((data: any) => {
            if (data) {
                if (this.userId > 0) {
                    this.socialWorkerList = data.filter(obj => obj.socialWorkerId != this.userId);
                } else {
                    this.socialWorkerList = data;
                }
            }
        });

    }
    getClinicList() {
        this.adminService.getClinicList().subscribe(
            (data: any) => {
                this.clinicList = data;
            });
    }

    getOrganisationDetails() {
        this.orgService.getCurrentOrganizationDetails().subscribe(
            (data: any) => {
                this.orgDetails = data;
                this.isAllowMultipleLocation = data.isAllowMultipleLocation ? data.isAllowMultipleLocation : false;
                this.isAllowMultipleClinician = data.isAllowMultipleClinician ? data.isAllowMultipleClinician : false;
                if (data.numberOfSocialWorkers != '' && data.numberOfSocialWorkers != Constants.All) {
                    this.isSocialWorkerMapped = true;
                } else {
                    this.isSocialWorkerMapped = false;
                }
                this.numberOfSocialWorkers = data.numberOfSocialWorkers;
                if (data.organizationType == Constants.SchoolDistrict ||data.organizationType == Constants.School || data.organizationType == Constants.University) {
                    this.isUniversitySchool = true;
                } else {
                    this.isUniversitySchool = false;
                }
            });
    }

    getPatientInfo() {
        this.patientService.getPatient(this.userId).subscribe((info: any) => {
            if (info) {
                this.orgService.getMappingClinicianList(info.clinics).subscribe((cinfo: any) => {
                    if (cinfo) {
                        if (this.isUniversitySchool) {
                            this.patientService.getSocialWorkersList(info.clinics).subscribe((data: any) => {
                                if (data) {
                                    if (info.clinics && info.clinics.length > 0) {
                                        this.socialWorkerList = data.filter(obj => obj.socialWorkerId != this.userId);
                                        this.clinicianList = cinfo.filter(obj => obj.clinicianId != this.userId);
                                    }
                                    this.userInfo = info;
                                    // if(info.secondaryRoles && info.secondaryRoles.length>0)
                                    // this.userInfo.secondaryRoleClinician=info.secondaryRoles[0];
                                    // else
                                    // this.userInfo.secondaryRoleClinician=-1;

                                    if (info.clinics && info.clinics.length > 0) {
                                        this.userInfo.clinic = info.clinics[0];
                                    }
                                    if (info.clinicians && info.clinicians.length > 0) {
                                        this.userInfo.clinician = info.clinicians[0];
                                    }

                                    if (info.clinics && info.clinics.length > 0) {
                                        if (info.socialWorkers.length > 0 && this.numberOfSocialWorkers == Constants.One) {
                                            this.userInfo.socialWorker = info.socialWorkers[0];
                                        }
                                        if (info.socialWorkers.length > 0 && this.numberOfSocialWorkers == Constants.Multiple) {
                                            this.userInfo.socialWorkers = info.socialWorkers;
                                        }
                                    }

                                }
                            });
                        } else {
                            this.clinicianList = cinfo.filter(obj => obj.clinicianId != this.userId);
                            this.userInfo = info;
                            if (info.clinics && info.clinics.length > 0) {
                                this.userInfo.clinic = info.clinics[0];
                            }
                            if (info.clinicians && info.clinicians.length > 0) {
                                this.userInfo.clinician = info.clinicians[0];
                            }


                        }
                    }
                });
                if (info.secondaryRoles && info.secondaryRoles.length > 0) {
                    this.userInfo.secondaryRoleClinician = info.secondaryRoles[0];
                } else {
                    this.userInfo.secondaryRoleClinician = -1;
                }
                info.phone = this.tel.transform(info.phone);
                this.addressInfo = info.address;
                this.firstAddress = this.addressInfo.address1;
                this.secondAddress = this.addressInfo.address2;
                this.city = info.address.city;
                this.state = this.addressInfo.state;
                this.dob = info.dob;
                this.familyRelationList = this.userInfo.relationDetail;
                if (this.addressInfo.zip != null && this.addressInfo.zip != undefined && this.addressInfo.zip.length > 5) {
                    this.zip = this.addressInfo.zip.substring(0, 5);
                } else {
                    this.zip = this.addressInfo.zip;
                }

            }
        });
    }

    public showClinics() {
        if (this.userService.CurrentUser) {
            if (this.userService.CurrentUser.roles.indexOf(Role.OrgAdmin) == -1) {
                this.isOrgAdmin = false;
            }
            if (this.userService.CurrentUser.isCaseManagement) {
                this.ClientLabel = Constants.Participants;
                this.ClinicianLabel = Constants.CaseManager;
            }
        } else {
            const userLoaded = this.userService.userInfoLoaded.subscribe(info => {
                if (this.userService.CurrentUser) {
                    if (this.userService.CurrentUser.roles.indexOf(Role.OrgAdmin) == -1) {
                        this.isOrgAdmin = false;
                    }
                    if (this.userService.CurrentUser.isCaseManagement) {
                        this.ClientLabel = Constants.Participants;
                        this.ClinicianLabel = Constants.CaseManager;
                    }
                    userLoaded.unsubscribe();
                }
            });
        }
    }

    public savePatient() {
        this.userInfo.userName = this.userInfo.userName.trim();
        if (this.userInfo == null) {
            this.userInfo = new UserInfo();
        }
        this.userInfo.address = new AddressInfo();
        if (this.userInfo.phone != null && this.userInfo.phone != undefined) {
            let ph = this.userInfo.phone;
            ph = ph.split('-').join('');
            this.userInfo.phone = ph;
            this.userInfo.countryCodeId = this.userInfo.countryCodeId > 0 ? this.userInfo.countryCodeId : this.countryPhCodeList[0].codeId;
        }
        if (this.userInfo.secondaryRoleClinician > 0 && this.userInfo.secondaryRoleClinician != undefined) {
            this.userInfo.secondaryRoles = [this.userInfo.secondaryRoleClinician];
        } else {
            this.userInfo.secondaryRoles = [];
        }
        this.userInfo.dob = this.dob ? this.datepipe.transform(new Date(this.dob), 'yyyy-MM-dd') : null;
        this.userInfo.address.address1 = this.firstAddress;
        this.userInfo.address.address2 = this.secondAddress;
        this.userInfo.address.city = this.city;
        this.userInfo.address.state = this.state;
        this.userInfo.address.zip = this.zip;
        if (this.isAllowMultipleLocation) {
            if (this.userInfo.clinicsNotinAppuser != undefined && this.userInfo.clinicsNotinAppuser.length > 0) {
                this.userInfo.clinicsNotinAppuser.forEach(element => {
                    this.userInfo.clinics.push(element);
                });
            }
        } else {
            this.userInfo.clinics = [];
            this.userInfo.clinics.push(this.userInfo.clinic);
        }
        if (this.isEnableClientMap) {
            if (this.role == this.ClinicianLabel) {
                this.userInfo.clinicians = [this.appuserId];
            } else {
                if (this.isAllowMultipleClinician) {
                    this.userInfo.clinicians = this.userInfo.clinicians;
                } else {
                    this.userInfo.clinicians = this.userInfo.clinician ? [this.userInfo.clinician] : undefined;
                }
            }
            if (this.isAllowMultipleClinician && this.userInfo.cliniciansNotInAppUser != undefined
                && this.userInfo.cliniciansNotInAppUser.length > 0) {
                this.userInfo.cliniciansNotInAppUser.forEach(element => {
                    this.userInfo.clinicians.push(element);
                });
            }
        }

        if (this.isEnableClientMap) {
            if (this.role == this.ClinicianLabel) {
                this.userInfo.clinicians = [this.appuserId];
            } else {
                if (this.isAllowMultipleClinician) {
                    this.userInfo.clinicians = this.userInfo.clinicians;
                } else {
                    this.userInfo.clinicians = this.userInfo.clinician ? [this.userInfo.clinician] : undefined;
                }
            }
            if (this.isAllowMultipleClinician && this.userInfo.cliniciansNotInAppUser != undefined
                && this.userInfo.cliniciansNotInAppUser.length > 0) {
                this.userInfo.cliniciansNotInAppUser.forEach(element => {
                    this.userInfo.clinicians.push(element);
                });
            }
        }
        if (this.isUniversitySchool && this.isSocialWorkerMapped && this.userInfo.socialWorker > 0) {

            this.userInfo.socialWorkers = [this.userInfo.socialWorker];
        }

        this.submitted = true;
        if (this.userId > 0) {
            this.patientService.CheckUnmappedClinicswithAppointments(this.userId, this.userInfo.clinics).subscribe((clinicsdata: any) => {
                if (clinicsdata == '') {
                    this.patientService.CheckUnmappedClinicianwithAppointments(this.userId, this.userInfo.clinicians)
                        .subscribe((cliniciandata: any) => {
                            if (cliniciandata == '') {
                                this.savePatients(this.userInfo);
                            } else {
                                this.notifier.notify('error', this.translateOrgSpecific.transform('CannotMapClinicianAppointment1') +
                                    this.ClinicianLabel + this.translateOrgSpecific.transform('CannotMapClinicianAppointment2')
                                     + cliniciandata);
                            }
                        });
                } else {
                    this.notifier.notify('error', this.translateOrgSpecific.transform('CannotMapMessage') + clinicsdata);
                }
            });
        } else {
            this.savePatients(this.userInfo);
        }
    }

    savePatients(userInfo) {
        if (userInfo.userName.trim().length > 0) {
            this.patientService.savePatient(userInfo).subscribe((data: any) => {
                if (data == 'success') {
                    this.notifier.getConfig().behaviour.autoHide = 5000;
                    this.notifier.notify('success', this.ClientLabel + this.translateOrgSpecific.transform('SaveSuccessMessage'));
                    this.router.navigate(['app/patient/list']);
                } else if (data == 'exists') {
                    this.userInfo.phone = this.tel.transform(userInfo.phone);
                    this.notifier.notify('error', this.translateOrgSpecific.transform('UsernameAlreadyExists'));
                }
            });
        }
    }

    getUserTimezone() {
        this.userService.getUserTimezone().subscribe(
            (data: any) => {
                this.timeZoneList = data;
            });
    }

    onChange(param) {
        if (this.isAllowMultipleLocation) {
            if (param.oldValue != null) {
                this.userInfo.clinicians = null;
                this.userInfo.socialWorkers = null;
            }
            if (param.value.length > 0) {
                this.GetMappingClinicianList(param.value);
                this.getSocialWorkersList(param.value);

            } else {
                this.clinicianList = [];
                this.socialWorkerList = [];
            }
        } else {
            const temp: any[] = [];
            if (param.clinicId > 0) {
                temp.push(param.clinicId);
                this.GetMappingClinicianList(temp);
                this.getSocialWorkersList(temp);

            } else {
                this.clinicianList = [];
                this.socialWorkerList = [];
            }
        }
    }


    GetMappingClinicianList(clinicIds) {
        this.orgService.getMappingClinicianList(clinicIds).subscribe((info: any) => {
            if (info) {
                if (this.userId > 0) {
                    this.clinicianList = info.filter(obj => obj.clinicianId != this.userId);
                } else {
                    this.clinicianList = info;
                }
            }
        });
    }


    onValueChange(event) {
        if (event != null) {
            this.ageAdded = true;
        } else if (this.isCaseManagement) {
            this.ageAdded = false;
        }
        this.age = 0;
        if (event) {
            const today = new Date();
            const birthDate = new Date(event);
            this.age = today.getFullYear() - birthDate.getFullYear();
            const Month = today.getMonth() - birthDate.getMonth();
            if (Month < 0 || (Month === 0 && today.getDate() < birthDate.getDate())) {
                this.age--;
            }
        }
    }


    getApplicationRole() {
        this.adminService.getApplicationRole().subscribe(
            (data: any) => {
                data = data.filter(obj => obj.role_name == Role.Clinician);
                data.forEach(element => {
                    element.role_name = this.translateOrgSpecific.transform(element.role_name);
                });
                const noneData = { role_name: 'None', application_role_id: -1 };
                data.push(noneData);
                this.roleList = data;
                this.userInfo.secondaryRoleClinician = -1;
            });
    }


    onVerifyUsername() {
        if (this.userInfo.userName && this.userInfo.userName.trim() != '') {
            this.userService.verifyUserName(this.userInfo.userName.trim()).subscribe((data: any) => {
                if (data == true) {
                    this.userNameBtnLabel = this.translateOrgSpecific.transform('InvalidUsername');
                    this.btnColorFlag = Constants.InvalidUserName;
                } else {
                    this.userNameBtnLabel = this.translateOrgSpecific.transform('ValidUserName');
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
        if (this.userInfo.firstName && this.userInfo.firstName.trim() != '' &&
            this.userInfo.lastName && this.userInfo.lastName.trim() != '') {
            this.userService.getSuggestedUsername(this.userInfo.firstName.trim(), this.userInfo.lastName.trim()).subscribe((data: any) => {
                this.userInfo.userName = data.username;
            });
        }
    }

    onUsernameChange(value) {
        this.btnColorFlag = Constants.VerifyUserName;
        this.userNameBtnLabel = this.translateOrgSpecific.transform('VerifyAvailability');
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
    
        }
    
    
      }
    
}
