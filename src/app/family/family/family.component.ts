import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { TelPipe } from 'src/app/common/pipes/tel.pipe';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { PatientService } from 'src/app/patient/patient.service';
import { AdminService } from 'src/app/user/admin.service';
import { UserService } from 'src/app/user/user.service';
import { UserInfo } from 'src/app/user/UserInfo';
import { FamilyService } from '../family.service';

@Component({
  selector: 'app-family',
  templateUrl: './family.component.html',
  styleUrls: ['./family.component.css']
})
export class FamilyComponent implements OnInit {

  title: string = this.orgSpecificPipe.transform('NewFamily');
  familyInfo: UserInfo = new UserInfo();
  relationList: any = [];
  clientList: any[] = [];
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  isEdit = false;
  public clientRelation: any[] = [];
  public patientName = '';
  public clinicId = 0;
  details: any[] = [];
  familyUserId: any;
  public clinicList: ClinicInfo[];
  userNameBtnLabel: string = this.orgSpecificPipe.transform('VerifyAvailability');
  countryPhCodeList: any[] = [];
  btnColorFlag: string = Constants.VerifyUserName;
  isShowBtn = false;
  maxLen = 12;
  phonePattern = '[0-9]{3}-[0-9]{3}-[0-9]{4}';
  IsAfricaPhonecode = false;
  africaphoneCode: any;

  constructor(private orgSpecificPipe: TranslateOrgSpecificPipe
    , private router: Router
    , private userService: UserService
    , private patientService: PatientService
    , private notifier: NotifierService
    , private familyService: FamilyService
    , private route: ActivatedRoute
    , private adminService: AdminService
    , private titleService: Title
    , private tel: TelPipe) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.orgSpecificPipe.transform('Families') + ' | ' + this.orgSpecificPipe.transform('PageTitle'));
    this.getCountryCodeList();
    this.getClinicList();
    this.getRelationList();
    this.getClientList();

    this.route.params.subscribe(param => {
      if (param['userid']) {
        this.isEdit = true;
        this.familyUserId = param['userid'];
        this.getFamilyInfo(param['userid']);
      } else {
        this.isShowBtn = true;
      }
    });
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
      });
  }

  getCountryCodeList() {
    this.userService.getCountryCodeList().subscribe((data: any) => {
      if (data.length) {
        this.countryPhCodeList = data;
        const found = data.find(ele => ele.value == Constants.SouthAfricaPhoneCode);
        this.africaphoneCode = found.codeId;
        this.familyInfo.countryCodeId = data[0].codeId;
      }
    });
  }

  getRelationList() {
    this.userService.getRelationList().subscribe((list: any) => {
      this.relationList = list;
    });
  }

  getClientList() {
    this.patientService.getPatients(this.patientName, this.clinicId != -1 ? this.clinicId : 0).subscribe((data: any) => {
      this.clientList = data;
    });
  }

  saveFamily() {
    if (this.familyInfo.userName.trim().length > 0) {
      this.familyInfo.userName = this.familyInfo.userName.trim();
      if (this.familyInfo.clinicsNotinAppuser != undefined && this.familyInfo.clinicsNotinAppuser.length > 0) {
        this.familyInfo.clinicsNotinAppuser.forEach(element => {
          this.familyInfo.clinics.push(element);
        });
      }
      if (this.familyInfo.phone != null && this.familyInfo.phone != undefined) {
        let ph = this.familyInfo.phone;
        ph = ph.split('-').join('');
        this.familyInfo.phone = ph;
      }
      this.familyInfo.relationDetail = this.clientRelation;
      this.familyService.createFamily(this.familyInfo).subscribe(
        (data: any) => {
          if (data == this.orgSpecificPipe.transform('Success')) {
            this.notifier.notify('success', this.orgSpecificPipe.transform('FamilyInformationSavedMessage'));
            this.router.navigate(['/app/family/list']);
          } else {
            this.notifier.notify('error', this.orgSpecificPipe.transform('UsernameAlreadyExists'));
          }
        });
    }
  }


  addClientRelation() {
    const names: any = [];
    // let nameDisp;
    for (let i = 0; i < this.familyInfo.family_clients.length; i++) {
      const dup = this.clientRelation.filter(obj => {
        if (obj.client == this.familyInfo.family_clients[i]) {
          names.push(obj.userName);
        }
      });
    }
    if (names.length) {
      this.notifier.notify('error', this.orgSpecificPipe.transform('DuplicateClientRelationErr') + ' ' + names.join(', '));
    } else {
      const relation = this.relationList.filter(obj => obj.codeId == this.familyInfo.relation);
      for (let i = 0; i < this.familyInfo.family_clients.length; i++) {
        const client = this.clientList.filter(obj => obj.patientId == this.familyInfo.family_clients[i]);
        this.clientRelation.push({
          id: this.clientRelation.length + 1,
          client: client[0].patientId,
          userName: client[0].displayName,
          relationName: relation[0].value,
          relation: relation[0].codeId
        });
      }
      this.familyInfo.relation = null;
      this.familyInfo.family_clients = null;
    }
  }

  removeRelation(i: any) {
    if (this.clientRelation.length) {
      this.clientRelation.splice(i, 1);
    }
  }

  getFamilyInfo(id: number) {
    if (id > 0) {
      this.title = this.orgSpecificPipe.transform('EditFamily');
    }
    this.familyService.getFamilyUserInfo(id).subscribe(
      (data: any) => {
        this.familyInfo.firstName = data.firstName;
        this.familyInfo.lastName = data.lastName;
        this.familyInfo.userName = data.userName;
        this.familyInfo.email = data.email;

        let isAfricancode = false;
         



        if (data.countryCodeId > 0) {
          this.familyInfo.countryCodeId = data.countryCodeId;
          if (this.africaphoneCode == this.familyInfo.countryCodeId) {
            isAfricancode = true;
          }
          else {
            isAfricancode = false;
          }
        }
        this.familyInfo.phone = this.tel.transform(data.phone,isAfricancode);
        this.familyInfo.clinics = data.clinics;
        this.familyInfo.clinicsNotinAppuser = data.clinicsNotinAppuser;
        this.familyInfo.apportisUserId = data.apportisUserId;
        this.familyInfo.relationDetail = data.relationDetail;
        this.clientRelation = data.relationDetail;
      }
    );
  }

  onVerifyUsername() {
    if (this.familyInfo.userName && this.familyInfo.userName.trim() != '') {
      this.userService.verifyUserName(this.familyInfo.userName.trim()).subscribe((data: any) => {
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

  onSuggestUsername() {
    if (this.familyInfo.firstName && this.familyInfo.firstName.trim() != '' && this.familyInfo.lastName && this.familyInfo.lastName.trim() != '') {
      this.userService.getSuggestedUsername(this.familyInfo.firstName.trim(), this.familyInfo.lastName.trim()).subscribe((data: any) => {
        this.familyInfo.userName = data.username;
      });
    }
  }

  onUsernameChange(value) {
    this.btnColorFlag = Constants.VerifyUserName;
    this.userNameBtnLabel = this.orgSpecificPipe.transform('VerifyAvailability');
    this.familyInfo.userName = value.replace(/\s/g, '');
  }
  
  phoneFormatChange(event: any) {
    const a = this.tel.transform(event, this.IsAfricaPhonecode);
    return a;
  }
  codeChange(event) {
    this.familyInfo.phone = '';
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
