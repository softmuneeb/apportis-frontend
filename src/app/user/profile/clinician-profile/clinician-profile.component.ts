import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { UserInfo } from '../../UserInfo';
import { AddressInfo } from '../../AddressInfo';
import { UserService } from '../../user.service';
import { NotifierService } from 'angular-notifier';
import { AdminService } from '../../admin.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { LicenseComponent } from '../license/license.component';
import { TelPipe } from 'src/app/common/pipes/tel.pipe';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Title } from '@angular/platform-browser';
import { Constants } from 'src/app/app.constants';
import { Role } from 'src/app/common';

@Component({
  selector: 'app-clinician-profile',
  templateUrl: './clinician-profile.component.html',
  styleUrls: ['./clinician-profile.component.css']
})
export class ClinicianProfileComponent implements OnInit {

  @ViewChild('profileImg') profileImg;
  @ViewChild('profileImgResize') profileImgResize; // Profile image set for small resolution

  clinicianProfileform: FormGroup;
  userInfo: UserInfo;
  addressInfo: AddressInfo = new AddressInfo();
  submitted = false;
  isClientAppointmentBook = false;
  showIsClientBook = false;
  licenseList: any = [];
  clinicianLicenseInfoId: number;
  licenseNumber: string;
  stateId: number;
  stateName: string;
  i = 0;
  deleteConfirm = false;
  isPrevDisable = false;
  isNextDisable = false;
  isUniversity_Or_School = false;
  isClinician = false;
  roleName: string;
  orgType: string;
  countryPhCodeList: any[] = [];
  maxLen = 12;
  phonePattern = '[0-9]{3}-[0-9]{3}-[0-9]{4}';
  IsAfricaPhonecode = false;
  africaphoneCode: any;
  constructor(private userService: UserService,
    private fb: FormBuilder,
    private notifier: NotifierService,
    private adminService: AdminService,
    private modalService: NgbModal,
    private tel: TelPipe,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private titleService: Title
  ) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle('Profile' + ' | ' + this.orgSpecificPipe.transform('PageTitle'));
    this.getCountryCodeList();
    this.getClientAppointmentBook();
    this.initDefaultForm();
    this.userService.getUserProfileInfo().subscribe((result: any) => {
      result.userInfo.phone = this.tel.transform(result.userInfo.phone);
      this.userInfo = result.userInfo;
      this.roleName = result.userInfo.roleName;
      this.isClinician = this.roleName == Role.Clinician ? true : false;
      this.orgType = result.userInfo.orgType;
      if (this.orgType == Constants.University || this.orgType == Constants.School || this.orgType == Constants.SchoolDistrict) {
        this.isUniversity_Or_School = true;
      }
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
    this.getLicenseList();

  }

  onUploadChange(imageurl) {
    if (this.userInfo != undefined) {
      this.userInfo.profileImageUrl = imageurl;
      this.profileImg.profileImageUrl = this.userInfo.profileImageUrl;
      this.profileImgResize.profileImageUrl = this.userInfo.profileImageUrl;
    }
  }

  getClientAppointmentBook() {
    this.adminService.getClientAppointmentBook().subscribe(
      (data: any) => {
        if (data && data.isClientAppointmentBook == true) {
          this.isClientAppointmentBook = true;
          this.adminService.getClinicList().subscribe(
            (lst: any) => {
              const filter = lst.filter(obj => (obj.isClientAppointmentBook == true));
              if (filter.length) {
                this.showIsClientBook = true;
              }
            }
          );
        }
      }
    );
  }

  initForm() {
    this.clinicianProfileform = this.fb.group({
      'firstname': new FormControl(this.userInfo.firstName, Validators.required),
      'lastname': new FormControl(this.userInfo.lastName, Validators.required),
      'userName': new FormControl(this.userInfo.userName, Validators.required),
      'email': new FormControl(this.userInfo.email, [Validators.email]),
      'countryCodeId': new FormControl(this.userInfo.countryCodeId ? this.userInfo.countryCodeId : this.countryPhCodeList[0].codeId),
      'phone': new FormControl(this.userInfo.phone),
      'address1': new FormControl(this.addressInfo.address1),
      'address2': new FormControl(this.addressInfo.address2),
      'city': new FormControl(this.addressInfo.city),
      'state': new FormControl(this.addressInfo.state),
      'zip': new FormControl(this.addressInfo.zip),
      'isClientAppointmentBook': new FormControl(this.userInfo.isClientAppointmentBook),
      'abbreviation': new FormControl(this.userInfo.abbreviation),
      'officeHours': new FormControl(this.userInfo.officeHours),
      'officeLocation': new FormControl(this.userInfo.officeLocation),
      'telehealthHours': new FormControl(this.userInfo.teleHealthHours),
    });
  }

  initDefaultForm() {
    this.clinicianProfileform = this.fb.group({
      'firstname': new FormControl('', Validators.required),
      'lastname': new FormControl('', Validators.required),
      'userName': new FormControl('', Validators.required),
      'email': new FormControl('', [Validators.email]),
      'countryCodeId': new FormControl(''),
      'phone': new FormControl(''),
      'address1': new FormControl(''),
      'address2': new FormControl(''),
      'city': new FormControl(''),
      'state': new FormControl(''),
      'zip': new FormControl('', [Validators.maxLength(5), Validators.minLength(5)]),
      'isClientAppointmentBook': new FormControl(),
      'abbreviation': new FormControl(),
      'officeHours': new FormControl(),
      'officeLocation': new FormControl(),
      'telehealthHours': new FormControl(),
    });
  }

  get f() { return this.clinicianProfileform.controls; }

  onSave() {
    this.userInfo.userId = 0;
    this.userInfo.firstName = this.clinicianProfileform.value.firstname;
    this.userInfo.lastName = this.clinicianProfileform.value.lastname;
    this.userInfo.userName = this.clinicianProfileform.value.userName;
    this.userInfo.email = this.clinicianProfileform.value.email;
    this.userInfo.countryCodeId = this.clinicianProfileform.value.countryCodeId;
    this.userInfo.phone = this.clinicianProfileform.value.phone;
    if (this.userInfo.phone != null && this.userInfo.phone != undefined) {
      let ph = this.userInfo.phone;
      ph = ph.split('-').join('');
      this.userInfo.phone = ph;
    }
    this.userInfo.isClientAppointmentBook = this.clinicianProfileform.value.isClientAppointmentBook;
    this.userInfo.abbreviation = this.clinicianProfileform.value.abbreviation;
    this.userInfo.officeHours = this.clinicianProfileform.value.officeHours;
    this.userInfo.officeLocation = this.clinicianProfileform.value.officeLocation;
    this.userInfo.teleHealthHours = this.clinicianProfileform.value.telehealthHours;
    this.addressInfo.addressId = this.userInfo.addressId == null ? 0 : this.userInfo.addressId;
    this.addressInfo.address1 = this.clinicianProfileform.value.address1;
    this.addressInfo.address2 = this.clinicianProfileform.value.address2;
    this.addressInfo.city = this.clinicianProfileform.value.city;
    this.addressInfo.state = this.clinicianProfileform.value.state;
    this.addressInfo.zipcode = this.clinicianProfileform.value.zip;
    this.addressInfo.zip = this.clinicianProfileform.value.zip;

    this.submitted = true;
    this.userService.updateUserProfile(this.userInfo, this.addressInfo).subscribe((data: HttpResponse<any>) => {
      this.notifier.notify('success', this.orgSpecificPipe.transform('YourInformationHasBeenSaved'));
    },
      ((err: HttpErrorResponse) => {
      })
    );
  }

  licensePopup(action: string) {
    const dialogRef = this.modalService.open(LicenseComponent, { size: 'lg', windowClass: 'invitestyle' });
    dialogRef.componentInstance.data = {
      action: action,
      clinicianLicenseInfoId: this.clinicianLicenseInfoId,
      stateId: this.stateId, licenseNumber: this.licenseNumber
    };
    dialogRef.result.then((result) => {
      this.i = action == 'add' ? 0 : this.i;
      this.getLicenseList();
    });
  }

  getLicenseList() {
    this.userService.getLicenseList().subscribe((result: any) => {
      this.licenseList = result;
      if (this.licenseList.length) {
        this.showData(this.i);
      }
    });
  }

  prev() {
    this.i = this.i - 1;
    if (this.i >= 0) {
      this.isPrevDisable = false;
      this.showData(this.i);
    } else {
      this.isPrevDisable = true;
      this.i = this.i + 1;
    }
  }

  next() {
    this.i = this.i + 1;
    if (this.i < this.licenseList.length) {
      this.isNextDisable = false;
      this.showData(this.i);
    } else {
      this.isNextDisable = true;
      this.i = this.i - 1;
    }
  }

  showData(i: number) {
    this.clinicianLicenseInfoId = this.licenseList[i].clinicianLicenseInfoId;
    this.licenseNumber = this.licenseList[i].licenseNumber;
    this.stateId = this.licenseList[i].stateId;
    this.stateName = this.licenseList[i].stateName;
  }

  confirmDelete() {
    this.deleteConfirm = true;
  }

  delete() {
    this.userService.deleteLicense(this.clinicianLicenseInfoId).subscribe(
      (data: any) => {
        this.notifier.notify('success', this.orgSpecificPipe.transform('DeleteLicenseSuccessMessage'));
        this.deleteConfirm = false;
        this.i = 0;
        this.getLicenseList();
      }
    );
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  getCountryCodeList() {
    this.userService.getCountryCodeList().subscribe((data: any) => {
      if (data.length) {
        this.countryPhCodeList = data;
        this.clinicianProfileform.patchValue({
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
    this.clinicianProfileform.patchValue({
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
