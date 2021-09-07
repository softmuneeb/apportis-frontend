import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { UserInfo } from '../UserInfo';
import { UserService } from '../user.service';
import { NotifierService } from 'angular-notifier';
import { Role } from 'src/app/common';
import { TelPipe } from 'src/app/common/pipes/tel.pipe';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Constants } from 'src/app/app.constants';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  @ViewChild('profileImg') profileImg;
  @ViewChild('profileImgResize') profileImgResize; // Profile image set for small resolution
  maxLen = 12;
  phonePattern = '[0-9]{3}-[0-9]{3}-[0-9]{4}';
  IsAfricaPhonecode = false;
  africaphoneCode: any;
  userform: FormGroup;
  userInfo: UserInfo;
  addressInfo: AddressInfo = new AddressInfo();
  submitted = false;
  isClinician = false;
  isPatient = false;
  relationList: any = [];
  isClientAppointmentBook = false;
  showIsClientBook = false;
  familyRelationList: any = [];
  isCasemanagement = false;
  countryPhCodeList: any[] = [];

  constructor(
    private userService: UserService,
    private fb: FormBuilder,
    private notifier: NotifierService,
    private tel: TelPipe,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private titleService: Title
  ) {
  }

  ngOnInit() {
    // set title
    this.titleService.setTitle('Profile' + ' | ' + this.orgSpecificPipe.transform('PageTitle'));
    this.initDefaultForm();
    this.getCountryCodeList();
    this.getEmergencyContactRelationsCategoryList();
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        this.isCasemanagement = info.isCaseManagement;
      }
    });
    this.userService.getUserProfileInfo().subscribe((result: any) => {
      result.userInfo.phone = this.tel.transform(result.userInfo.phone);
      result.userInfo.emergencyPhone = this.tel.transform(result.userInfo.emergencyPhone);
      if (result.userInfo.dob != null && result.userInfo.dob != undefined) {
        result.userInfo.dob = new Date(result.userInfo.dob);
      }
      this.userInfo = result.userInfo;
      this.familyRelationList = this.userInfo.relationDetail;
      this.isClinician = this.userInfo.roleName == Role.CaseManager ? true : false ||
        this.userInfo.roleName == Role.Clinician ? true : false;
      // return true Clinician or Case manger Role
      this.isPatient = this.userInfo.roleName == Role.Patient ? true : false ||
        this.userInfo.roleName == Role.Participants ? true : false;
      // return true Patient or ParticipantRole Role
      this.addressInfo = result.addressInfo;
      if (this.addressInfo.zip != null && this.addressInfo.zip != undefined && this.addressInfo.zip.length > 5) {
        this.addressInfo.zip = this.addressInfo.zip.substring(0, 5);
      }
      if (!this.addressInfo) {
        this.addressInfo = <AddressInfo>{};
      }
      if (this.userInfo.profileImageUrl) {
        this.profileImg.profileImageUrl = this.userInfo.profileImageUrl;
        this.profileImgResize.profileImageUrl = this.userInfo.profileImageUrl;
      }
      this.initForm();
    });
  }

  onUploadChange(imageurl) {
    if (this.userInfo != undefined) {
      this.userInfo.profileImageUrl = imageurl;
      this.profileImg.profileImageUrl = this.userInfo.profileImageUrl;
      this.profileImgResize.profileImageUrl = this.userInfo.profileImageUrl;
    }
  }

  getEmergencyContactRelationsCategoryList() {
    this.userService.getRelationList().subscribe((list: any) => {
      this.relationList = list;
      if (this.userInfo != undefined && this.userInfo.emergencyContactRelation != undefined &&
        this.userInfo.emergencyContactRelation != null && this.userInfo.emergencyContactRelation != 0) {
        const result = list.filter(obj => obj.codeId == this.userInfo.emergencyContactRelation);
        if (result.length > 0) {
          this.userInfo.emergencyContactRelation = result[0].codeId;
        }
      }
    });
  }

  onSave() {
    this.userInfo.userId = 0;
    this.userInfo.firstName = this.userform.value.firstname;
    this.userInfo.lastName = this.userform.value.lastname;
    this.userInfo.nickName = this.userform.value.nickname;
    this.userInfo.telemedicineUsername = this.userform.value.telemedicinename;
    this.userInfo.userName = this.userform.value.userName;
    this.userInfo.email = this.userform.value.email;
    this.userInfo.countryCodeId = this.userform.value.countryCodeId;
    this.userInfo.phone = this.userform.value.phone;
    if (this.userInfo.phone != null && this.userInfo.phone != undefined) {
      let ph = this.userInfo.phone;
      ph = ph.split('-').join('');
      this.userInfo.phone = ph;
    }
    this.userInfo.dob = this.userform.value.dob;
    this.userInfo.license = this.userform.value.license;
    this.userInfo.emergencyContact = this.userform.value.emergencyContact;
    this.userInfo.emergencyPhone = this.userform.value.emergencyPhone;
    if (this.userInfo.emergencyPhone != null && this.userInfo.emergencyPhone != undefined) {
      let ph = this.userInfo.emergencyPhone;
      ph = ph.split('-').join('');
      this.userInfo.emergencyPhone = ph;
    }
    this.userInfo.emergencyContactRelation = this.userform.value.emergencyContactRelation;
    this.userInfo.isClientAppointmentBook = this.userform.value.isClientAppointmentBook;
    this.addressInfo.addressId = this.userInfo.addressId == null ? 0 : this.userInfo.addressId;
    this.addressInfo.address1 = this.userform.value.address1;
    this.addressInfo.address2 = this.userform.value.address2;
    this.addressInfo.city = this.userform.value.city;
    this.addressInfo.state = this.userform.value.state;
    this.addressInfo.zipcode = this.userform.value.zip;
    this.addressInfo.zip = this.userform.value.zip;
    this.submitted = true;
    this.userService.updateUserProfile(this.userInfo, this.addressInfo).subscribe((data: HttpResponse<any>) => {
      this.notifier.notify('success', this.orgSpecificPipe.transform('YourInformationHasBeenSaved'));
    },
      ((err: HttpErrorResponse) => {

      })
    );
  }

  initForm() {
    this.userform = this.fb.group({
      'firstname': new FormControl(this.userInfo.firstName, Validators.required),
      'lastname': new FormControl(this.userInfo.lastName, Validators.required),
      'nickname': new FormControl(this.userInfo.nickName),
      'telemedicinename': new FormControl(this.userInfo.telemedicineUsername),
      'userName': new FormControl(this.userInfo.userName, Validators.required),
      'email': new FormControl(this.userInfo.email, [Validators.email]),
      'countryCodeId': new FormControl(this.userInfo.countryCodeId ? this.userInfo.countryCodeId : this.countryPhCodeList[0].codeId),
      'phone': new FormControl(this.userInfo.phone),
      'dob': new FormControl(this.userInfo.dob),
      'address1': new FormControl(this.addressInfo.address1),
      'address2': new FormControl(this.addressInfo.address2),
      'city': new FormControl(this.addressInfo.city),
      'state': new FormControl(this.addressInfo.state),
      'zip': new FormControl(this.addressInfo.zip),
      'license': new FormControl(this.userInfo.license),
      'emergencyContact': new FormControl(this.userInfo.emergencyContact),
      'emergencyPhone': new FormControl(this.userInfo.emergencyPhone),
      'emergencyContactRelation': new FormControl(this.userInfo.emergencyContactRelation),
      'isClientAppointmentBook': new FormControl(this.userInfo.isClientAppointmentBook)
    });
  }

  initDefaultForm() {
    this.userform = this.fb.group({
      'firstname': new FormControl('', Validators.required),
      'lastname': new FormControl('', Validators.required),
      'nickname': new FormControl(''),
      'telemedicinename': new FormControl(''),
      'userName': new FormControl({ value: '', disabled: true }, Validators.required),
      'email': new FormControl('', [Validators.email]),
      'countryCodeId': new FormControl(''),
      'phone': new FormControl(''),
      'dob': new FormControl(''),
      'address1': new FormControl(''),
      'address2': new FormControl(''),
      'city': new FormControl(''),
      'state': new FormControl(''),
      'zip': new FormControl('', [Validators.maxLength(5), Validators.minLength(5)]),
      'license': new FormControl(''),
      'emergencyContact': new FormControl(''),
      'emergencyPhone': new FormControl(),
      'emergencyContactRelation': new FormControl(),
      'isClientAppointmentBook': new FormControl(),
    });
  }

  get f() { return this.userform.controls; }

  getCountryCodeList() {
    this.userService.getCountryCodeList().subscribe((data: any) => {
      if (data.length) {
        this.countryPhCodeList = data;
        const found = data.find(ele => ele.value == Constants.SouthAfricaPhoneCode);
        this.africaphoneCode = found.codeId;
        this.userform.patchValue({
          countryCodeId: data[0].codeId
        });
      }
    });
  }

  phoneFormatChange(event: any) {
    const a = this.tel.transform(event, this.IsAfricaPhonecode);
    return a;
  }
  codeChange(event) {
    this.userform.patchValue({
      phone :''
    });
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
