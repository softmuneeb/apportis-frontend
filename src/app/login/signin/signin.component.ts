import { Component, OnInit } from '@angular/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Alert } from 'src/app/login/alert';
import { UserService } from 'src/app/user/user.service';
import { UserInfo } from 'src/app/user/UserInfo';
import { SignInInfo } from './signinInfo';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent implements OnInit {

 
  signinForm: FormGroup;
  signinInfo: SignInInfo = new SignInInfo();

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
