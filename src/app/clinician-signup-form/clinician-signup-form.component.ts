import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { signinInfo } from '../models/signinInfo';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { UserInfo } from '../models/UserInfo';

@Component({
  selector: 'app-clinician-signup-form',
  templateUrl: './clinician-signup-form.component.html',
  styleUrls: ['./clinician-signup-form.component.css']
})
export class ClinicianSignupFormComponent implements OnInit {

  userform: FormGroup;
  userInfo: UserInfo = new UserInfo();
  
  constructor(private userService: UserService, private fb: FormBuilder, private router: Router ) {

   }

  ngOnInit() {
    this.userform = this.fb.group({
      'firstname' : new FormControl(this.userInfo.first_name, Validators.required),
      'lastname' : new FormControl(this.userInfo.last_name, Validators.required),
      'email' : new FormControl(this.userInfo.email, [Validators.required, Validators.email]),
      'password' : new FormControl(this.userInfo.password, [Validators.required, Validators.minLength(8)])
    })
  }

  onSubmit() {
    this.userInfo.first_name = this.userform.value.firstname;
    this.userInfo.last_name = this.userform.value.lastname;
    this.userInfo.email = this.userform.value.email;
    this.userInfo.password = this.userform.value.password;
    this.userInfo.is_active = true;
    this.userInfo.roles = ['clinician'];

    this.userService.signUp(this.userInfo).subscribe(data => {
      debugger;
      this.onSignUpSuccess();
    }, err => {
      console.log(err);
    })

  }

  onSignUpSuccess() {
    window.alert("Thank you for creating an account! We'll take you back to sign in.");
    this.router.navigate(["/signin"]);
  }

}
