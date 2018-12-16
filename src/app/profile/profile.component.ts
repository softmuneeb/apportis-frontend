import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder,Validators,FormControl,  } from '@angular/forms';
import { UserInfo } from '../models/UserInfo';
import { UserService } from '../services/user.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { AddressInfo } from '../models/AddressInfo';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  userform: FormGroup;
  userInfo: UserInfo = new UserInfo();
  addressInfo: AddressInfo = new AddressInfo();
  edit: boolean;

  constructor(private userService: UserService, private fb: FormBuilder, private router: Router) {
   }

  ngOnInit() {
    debugger;
    if (this.userService.CurrentUser == null) {
      this.userService.getUserInfo(localStorage.getItem("user_id")).subscribe(
        (userInfo: any) =>
        {
          this.userService.CurrentUser = userInfo;
          this.userService.getAddressInfo(this.userService.CurrentUser.address_id).subscribe(
            (addressInfo: any) =>
            {
              this.userService.CurrentUserAddress = addressInfo;
              this.initForm();
            },
          )
        },
      )
    } else {
      this.userService.getAddressInfo(this.userService.CurrentUser.address_id).subscribe(
        (addressInfo: any) =>
        {
          this.userService.CurrentUserAddress = addressInfo;
          this.initForm();
        },
      )
    }
    this.edit = false;

  }

  editToggle() {
    this.edit == false ? this.edit = true : this.edit = false;
  }

  onSubmit() {
    this.userInfo.apportis_user_id = this.userService.CurrentUser.apportis_user_id;
    this.userInfo.first_name = this.userform.value.firstname;
    this.userInfo.last_name = this.userform.value.lastname;
    this.userInfo.user_nickname = this.userform.value.nickname;
    this.userInfo.email = this.userform.value.email;
    this.userInfo.phone = this.userform.value.phone;
    this.addressInfo.address_id = this.userService.CurrentUser.address_id;
    this.addressInfo.address1 = this.userform.value.address1;
    this.addressInfo.address2 = this.userform.value.address2;
    this.addressInfo.city = this.userform.value.city;
    this.addressInfo.state = this.userform.value.state;
    this.addressInfo.zip_code = this.userform.value.zip;

    this.userService.updateUser(this.userInfo, this.addressInfo).subscribe((data: HttpResponse<any>) => {
      this.onUpdateSuccess(data["user"]);
     window.alert("Your information has been saved!")
    }, ((err: HttpErrorResponse) => {
    })
    )
  }

  onUpdateSuccess(user: UserInfo) {
    debugger;
    this.userService.CurrentUser = user;
    this.userService.setUserName(user.first_name + ' ' + user.last_name);
  }

  initForm() {
    this.userform = this.fb.group({
      'firstname' : new FormControl(this.userService.CurrentUser.first_name, Validators.required),
      'lastname' : new FormControl(this.userService.CurrentUser.last_name, Validators.required),
      'nickname' : new FormControl(this.userService.CurrentUser.user_nickname),
      'email' : new FormControl(this.userService.CurrentUser.email, [Validators.required, Validators.email]), 
      'phone' : new FormControl(this.userService.CurrentUser.phone),   
      'address1' : new FormControl(this.userService.CurrentUserAddress.address1),
      'address2' : new FormControl(this.userService.CurrentUserAddress.address2),
      'city' : new FormControl(this.userService.CurrentUserAddress.city),
      'state' : new FormControl(this.userService.CurrentUserAddress.state),
      'zip' : new FormControl(this.userService.CurrentUserAddress.zip_code),
    });
  }

}
