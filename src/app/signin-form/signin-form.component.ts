import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Alert, AlertType } from '../models/alert';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { signinInfo } from '../models/signinInfo';
import { Router } from '@angular/router';
import { UserInfo } from '../models/UserInfo';

@Component({
  selector: 'app-signin-form',
  templateUrl: './signin-form.component.html',
  styleUrls: ['./signin-form.component.css']
})
export class SigninFormComponent implements OnInit {

  signinForm: FormGroup;
  signinInfo: signinInfo = new signinInfo();

  public alert: Alert;

  constructor(private userService: UserService, private fb: FormBuilder, private router: Router) { }

  ngOnInit() {
    this.signinForm = this.fb.group({
      'email': new FormControl(this.signinInfo.email, [Validators.required, Validators.email]),
      'password': new FormControl(this.signinInfo.password, [Validators.required, Validators.minLength(8)])
    })
  }

  onSubmit() {
    this.signinInfo.email = this.signinForm.value.email;
    this.signinInfo.password = this.signinForm.value.password;

    this.userService.signIn(this.signinInfo).subscribe((data: HttpResponse<any>) => {
      this.onSigninSuccess(data["token"], data["user"]);
    }, ((err: HttpErrorResponse) => {
      this.onSignInFail();
    })
    )
  }

  onSigninSuccess(token: string, user: UserInfo) {
    this.userService.CurrentUser = user;
    this.userService.setAuthToken(token);
    this.userService.setUserName(user.first_name + " " + user.last_name);
    this.userService.setUserId(user.apportis_user_id.toString());
    this.router.navigate(["/home"]);
  }

  onSignInFail() {
    window.alert("Wrong username or passwordt. Please try again!");
  }

}
