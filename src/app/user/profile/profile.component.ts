import { Component, OnInit, NgZone, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl, } from '@angular/forms';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { UserInfo } from '../UserInfo';
import { UserService } from '../user.service';
//import { userInfo } from 'os';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  @ViewChild('profileImg') profileImg;

  userform: FormGroup;
  userInfo: UserInfo;
  addressInfo: AddressInfo = new AddressInfo();
  edit: boolean;

  constructor(private userService: UserService, private fb: FormBuilder, private router: Router, private zone: NgZone) {
  }

  ngOnInit() {
    this.initDefaultForm();
    this.userService.getUserProfileInfo().subscribe((result: any) => {
      console.log(result);
      this.userInfo = result.userInfo;
      this.addressInfo = result.addressInfo;
      if (this.userInfo.profileImageUrl == "" || this.userInfo.profileImageUrl == null) {
        this.profileImg.profileImageUrl = "https://storage.googleapis.com/apportis-user-profile-img/Erik-Jezz-2";
      }
      else {
        this.profileImg.profileImageUrl = this.userInfo.profileImageUrl;
      }
      this.initForm();
    });
    this.edit = false;

  }

  editToggle() {
    this.edit == false ? this.edit = true : this.edit = false;
  }

  onSubmit() {

  }

  onSave() {
    this.userInfo.userId = 0;
    this.userInfo.firstName = this.userform.value.firstname;
    this.userInfo.lastName = this.userform.value.lastname;
    this.userInfo.nickName = this.userform.value.nickname;
    this.userInfo.telemedicineUsername = this.userform.value.telemedicinename;
    this.userInfo.email = this.userform.value.email;
    this.userInfo.phone = this.userform.value.phone;

    this.addressInfo.addressId = this.userInfo.addressId == null ? 0 : this.userInfo.addressId;
    this.addressInfo.address1 = this.userform.value.address1;
    this.addressInfo.address2 = this.userform.value.address2;
    this.addressInfo.city = this.userform.value.city;
    this.addressInfo.state = this.userform.value.state;
    this.addressInfo.zipcode = this.userform.value.zip;
    this.addressInfo.zip = this.userform.value.zip;

    this.userService.updateUserProfile(this.userInfo, this.addressInfo).subscribe((data: HttpResponse<any>) => {
      this.onUpdateSuccess(data["user"]);
      window.alert("Your information has been saved!")
    },
      ((err: HttpErrorResponse) => {

      })
    )
  }

  onUpdateSuccess(user: UserInfo) {
    debugger;
    this.userService.CurrentUser = user;
    this.userService.setUserName(user.firstName + ' ' + user.lastName);
  }

  initForm() {
    this.userform = this.fb.group({
      'firstname': new FormControl(this.userInfo.firstName, Validators.required),
      'lastname': new FormControl(this.userInfo.lastName, Validators.required),
      'nickname': new FormControl(this.userInfo.nickName, Validators.required),
      'telemedicinename': new FormControl(this.userInfo.telemedicineUsername),
      'email': new FormControl(this.userInfo.email, [Validators.required, Validators.email]),
      'phone': new FormControl(this.userInfo.phone),
      'address1': new FormControl(this.addressInfo.address1),
      'address2': new FormControl(this.addressInfo.address2),
      'city': new FormControl(this.addressInfo.city),
      'state': new FormControl(this.addressInfo.state),
      'zip': new FormControl(this.addressInfo.zip),
    });
  }

  initDefaultForm() {
    this.userform = this.fb.group({
      'firstname': new FormControl('', Validators.required),
      'lastname': new FormControl('', Validators.required),
      'nickname': new FormControl(''),
      'telemedicinename': new FormControl(''),
      'email': new FormControl('', [Validators.required, Validators.email]),
      'phone': new FormControl(''),
      'address1': new FormControl(''),
      'address2': new FormControl(''),
      'city': new FormControl(''),
      'state': new FormControl(''),
      'zip': new FormControl(''),
    });
  }

}
