import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { UserInfo } from 'src/app/user/UserInfo';
import { PatientService } from 'src/app/patient/patient.service';
import { NotifierService } from 'angular-notifier';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Constants } from 'src/app/app.constants';
import { UserService } from 'src/app/user/user.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';

@Component({
  selector: 'app-patient-registration',
  templateUrl: './patient-registration.component.html',
  styleUrls: ['./patient-registration.component.css']
})
export class PatientRegistrationComponent implements OnInit {

  @Output() saveclickEvent = new EventEmitter<any>();
  public appuserId: number;
  public patientRegisterform: FormGroup;
  public userInfo: UserInfo = new UserInfo();
  submitted = false;
  countryPhCodeList: any[] = [];
  userNameBtnLabel: string = this.translateOrgSpecific.transform('VerifyAvailability');
  btnColorFlag: string = Constants.VerifyUserName;
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  constructor(private fb: FormBuilder,
    private patientService: PatientService,
    private notifier: NotifierService,
    private userService: UserService,
    private translateOrgSpecific: TranslateOrgSpecificPipe,
    public activeModal: NgbActiveModal
  ) {

  }

  ngOnInit() {
    this.patientRegisterform = this.fb.group({
      firstName: new FormControl(null, Validators.required),
      lastName: new FormControl(null, Validators.required),
      userName: new FormControl(null, Validators.required),
      email: new FormControl(null),
      countryCodeId: new FormControl(null),
      phone: new FormControl(null),
      address1: new FormControl(null),
      address2: new FormControl(null),
      city: new FormControl(null),
      state: new FormControl(null),
      zip: new FormControl(null),
    });

    this.getCountryCodeList();
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        this.appuserId = info.apportisUserId;
      }
    });
  }

  get f() { return this.patientRegisterform.controls; }

  getCountryCodeList() {
    this.userService.getCountryCodeList().subscribe((data: any) => {
      if (data.length) {
        this.countryPhCodeList = data;
        this.patientRegisterform.patchValue({
          countryCodeId: data[0].codeId
        });
      }
    });
  }

  public savePatient() {
    const f: any = this.patientRegisterform.value;
    if (this.userInfo == null) {
      this.userInfo = new UserInfo();
    }
    this.userInfo.firstName = f.firstName;
    this.userInfo.lastName = f.lastName;
    this.userInfo.userName = f.userName.trim();
    this.userInfo.address = new AddressInfo();
    this.userInfo.countryCodeId = f.countryCodeId;
    this.userInfo.phone = f.phone;
    if (this.userInfo.phone != null && this.userInfo.phone != undefined) {
      let ph = this.userInfo.phone;
      ph = ph.split('-').join('');
      this.userInfo.phone = ph;
    }
    this.userInfo.email = f.email;
    this.userInfo.address.address1 = this.patientRegisterform.value.address1;
    this.userInfo.address.address2 = this.patientRegisterform.value.address2;
    this.userInfo.address.city = this.patientRegisterform.value.city;
    this.userInfo.address.state = this.patientRegisterform.value.state;
    this.userInfo.address.zip = this.patientRegisterform.value.zip;
    this.userInfo.clinicians = [this.appuserId];
    this.submitted = true;
    if (this.userInfo.userName.trim().length > 0) {
      this.patientService.saveAnonymousPatient(this.userInfo).subscribe((data: any) => {
        if (data.apportisUserId != null) {
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('success', this.translateOrgSpecific.transform('ClientInfoSavedMsg'));
          this.saveclickEvent.emit(data);
          this.activeModal.close(data);
        }
        if (data.apportisUserId == null) {
          this.notifier.notify('error', this.translateOrgSpecific.transform('UsernameAlreadyExists'));
        }
      });
    }
  }

  onClose() {
    this.activeModal.close();
  }

  onVerifyUsername() {
    if (this.patientRegisterform.value.userName && this.patientRegisterform.value.userName.trim() != '') {
      this.userService.verifyUserName(this.patientRegisterform.value.userName).subscribe((data: any) => {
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

  onSuggestUsername() {
    if (this.patientRegisterform.value.firstName && this.patientRegisterform.value.firstName.trim() != '' && this.patientRegisterform.value.lastName && this.patientRegisterform.value.lastName.trim() != '') {
      this.userService.getSuggestedUsername(this.patientRegisterform.value.firstName, this.patientRegisterform.value.lastName).subscribe((data: any) => {
        this.patientRegisterform.patchValue({
          userName: data.username
        });
      });
    }
  }

  onUsernameChange(value) {
    this.btnColorFlag = Constants.VerifyUserName;
    this.userNameBtnLabel = this.translateOrgSpecific.transform('VerifyAvailability');
    this.patientRegisterform.patchValue({
      userName: value.replace(/\s/g, '')
    });
  }

}
