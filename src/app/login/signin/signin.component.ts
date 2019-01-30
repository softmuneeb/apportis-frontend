import { Component, OnInit } from '@angular/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Alert } from 'src/app/login/alert';
import { UserService } from 'src/app/user/user.service';
import { UserInfo } from 'src/app/user/UserInfo';
import { SignInInfo } from './signinInfo';
import { NotifierService } from "angular-notifier";

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent implements OnInit {


  signinForm: FormGroup;
  signinInfo: SignInInfo = new SignInInfo();

  public alert: Alert;
  submitted = false;

  constructor(private userService: UserService, private fb: FormBuilder, private router: Router,
    private notifier: NotifierService) { }

  ngOnInit() {
    this.signinForm = this.fb.group({
      'email': new FormControl(this.signinInfo.email, [Validators.required, Validators.email]),
      'password': new FormControl(this.signinInfo.password, [Validators.required])
    })
  }

  onSubmit() {
    this.submitted = true;
    if (this.signinForm.valid) {
      this.signinInfo.email = this.signinForm.value.email;
      this.signinInfo.password = this.signinForm.value.password;
      this.userService.signIn(this.signinInfo).subscribe((data: HttpResponse<any>) => {
        this.onSigninSuccess(data);
      }, ((err: HttpErrorResponse) => {
        this.onSignInFail();
      })
      )
    }
    else {
      this.notifier.getConfig().behaviour.autoHide = false;
      this.notifier.notify('error', 'Invalid username/password');
     // alert('invalid username/password');
    }
  }


  onSigninSuccess(data: any) {
    this.userService.setAuthToken(data['token']);
    this.router.navigate(["/app/dashboard"]);
  }

  onSignInFail() {
    this.notifier.getConfig().behaviour.autoHide = false;
    this.notifier.notify('error', 'Wrong username or password. Please try again!');
   // window.alert("Wrong username or passwordt. Please try again!");
  }
  get f() { return this.signinForm.controls; }

}
