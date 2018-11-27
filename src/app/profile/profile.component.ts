import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder,Validators,FormControl,  } from '@angular/forms';
import { UserInfo } from '../models/UserInfo';
import { UserService } from '../services/user.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  userform: FormGroup;
  userInfo: UserInfo = new UserInfo();

  constructor(private userService: UserService, private fb: FormBuilder) {
    this.userInfo = userService.CurrentUser;
   }

  ngOnInit() {
    this.userform = this.fb.group({
      'firstname' : new FormControl(this.userInfo.first_name, Validators.required),
      'lastname' : new FormControl(this.userInfo.last_name, Validators.required),
      'email' : new FormControl(this.userInfo.email, [Validators.required, Validators.email]),
      // 'address1' : new FormControl(this.userInfo.address1, [Validators.required]),
      // 'address2' : new FormControl(this.userInfo.address2),
      // 'city' : new FormControl(this.userInfo.city, [Validators.required]),
      // 'state' : new FormControl(this.userInfo.state, [Validators.required]),
    })
  }

  onSubmit() {

    this.userInfo.first_name = this.userform.value.firstname;
    this.userInfo.last_name = this.userform.value.lastname;
    this.userInfo.email = this.userform.value.email;

    debugger;
    this.userService.updateUser(this.userInfo).subscribe((data: HttpResponse<any>) => {
     
    }, ((err: HttpErrorResponse) => {
    })
    )
  }

}
