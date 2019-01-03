import { Component, OnInit, NgZone } from '@angular/core';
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

  userform: FormGroup;
  userInfo: UserInfo;
  addressInfo: AddressInfo = new AddressInfo();
  edit: boolean;

  constructor(private userService: UserService, private fb: FormBuilder, private router: Router, private zone: NgZone) {
  }

  ngOnInit() {
    debugger;
    this.initDefaultForm();
    this.userService.getUserProfileInfo().subscribe((result:any)=>{
      console.log(result);
      this.userInfo=result.userInfo;
      this.addressInfo=result.addressInfo;
      this.initForm();
    });

    // if (this.userService.CurrentUser == null) {
    //   this.initDefaultForm();
      
    //   // this.userService.getUserInfo().subscribe(
    //   //   (userInfo: any) => {
    //   //     this.userService.CurrentUser = userInfo;
    //   //     this.userService.getAddressInfo(this.userService.CurrentUser.address_id).subscribe(
    //   //       (addressInfo: any) => {
    //   //         this.userService.CurrentUserAddress = addressInfo;
    //   //        this.initForm();
    //   //       },
    //   //     )
    //   //   },
    //   // )
    // } else {
    //   this.userService.getAddressInfo(this.userService.CurrentUser.addressId).subscribe(
    //     (addressInfo: any) => {
    //       this.userService.CurrentUserAddress = addressInfo;
    //       this.initForm();
    //     },
    //   )
    // }
    this.edit = false;

  }

  editToggle() {
    this.edit == false ? this.edit = true : this.edit = false;
  }

  onSubmit() {
    // this.userInfo.apportis_user_id = this.userService.CurrentUser.apportis_user_id;
    // this.userInfo.first_name = this.userform.value.firstname;
    // this.userInfo.last_name = this.userform.value.lastname;
    // this.userInfo.user_nickname = this.userform.value.nickname;
    // this.userInfo.tel_username = this.userform.value.telemedicinename;
    // this.userInfo.email = this.userform.value.email;
    // this.userInfo.phone = this.userform.value.phone;
    // this.addressInfo.address_id = this.userService.CurrentUser.address_id;
    // this.addressInfo.address1 = this.userform.value.address1;
    // this.addressInfo.address2 = this.userform.value.address2;
    // this.addressInfo.city = this.userform.value.city;
    // this.addressInfo.state = this.userform.value.state;
    // this.addressInfo.zip_code = this.userform.value.zip;

    // this.userService.updateUser(this.userInfo, this.addressInfo).subscribe((data: HttpResponse<any>) => {
    //   this.onUpdateSuccess(data["user"]);
    //   window.alert("Your information has been saved!")
    // }, ((err: HttpErrorResponse) => {
    // })
    // )
  }

  onSave() {
    this.userInfo.userId=0;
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
    this.addressInfo.zip=this.userform.value.zip;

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
      'nickname': new FormControl(this.userInfo.nickName,Validators.required),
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
