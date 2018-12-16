import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { FormGroup, FormBuilder,Validators,FormControl,  } from '@angular/forms';
import { UserInfo } from '../models/UserInfo';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup-form',
  templateUrl: './signup-form.component.html',
  styleUrls: ['./signup-form.component.css']
})
export class SignupFormComponent implements OnInit {

  userform: FormGroup;
  userInfo: UserInfo = new UserInfo();
  
  constructor(private userService: UserService, private fb: FormBuilder, private router: Router ) { }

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
    this.userInfo.roles = ['patient'];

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
