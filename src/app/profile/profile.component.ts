import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder,Validators,FormControl,  } from '@angular/forms';
import { UserInfo } from '../models/UserInfo';
import { UserService } from '../services/user.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  userform: FormGroup;
  userInfo: UserInfo = new UserInfo();

  edit: boolean;

  constructor(private userService: UserService, private fb: FormBuilder, private router: Router) {
    this.userInfo = userService.CurrentUser;
   }

  ngOnInit() {
    this.userform = this.fb.group({
      'firstname' : new FormControl(this.userInfo.first_name, Validators.required),
      'lastname' : new FormControl(this.userInfo.last_name, Validators.required),
      'email' : new FormControl(this.userInfo.email, [Validators.required, Validators.email]), 
      'phone' : new FormControl(this.userInfo.phone),   
      'address1' : new FormControl(this.userInfo.address1),
      'address2' : new FormControl(this.userInfo.address2),
      'city' : new FormControl(this.userInfo.city),
      'state' : new FormControl(this.userInfo.state),
      'zip' : new FormControl(this.userInfo.zip_code),
    });
    this.edit = false;
  }

  editToggle() {
    this.edit == false ? this.edit = true : this.edit = false;
  }

  onSubmit() {
    debugger;

    this.userInfo.first_name = this.userform.value.firstname;
    this.userInfo.last_name = this.userform.value.lastname;
    this.userInfo.email = this.userform.value.email;
    this.userInfo.phone = this.userform.value.phone;
    this.userInfo.address1 = this.userform.value.address1;
    this.userInfo.address2 = this.userform.value.address2;
    this.userInfo.city = this.userform.value.city;
    this.userInfo.state = this.userform.value.state;
    this.userInfo.zip_code = this.userform.value.zip;

    this.userService.updateUser(this.userInfo).subscribe((data: HttpResponse<any>) => {
      this.onUpdateSuccess(data["user"]);
     window.alert("Your information has been saved!")
    }, ((err: HttpErrorResponse) => {
    })
    )
  }

  onUpdateSuccess(user: UserInfo) {
    this.userService.CurrentUser = user;
    this.userService.setUserName(user.first_name + ' ' + user.last_name);
  }

}
