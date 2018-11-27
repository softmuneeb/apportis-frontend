import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { FormGroup, FormBuilder,Validators,FormControl,  } from '@angular/forms';
import { UserInfo } from '../models/UserInfo';

@Component({
  selector: 'app-signup-form',
  templateUrl: './signup-form.component.html',
  styleUrls: ['./signup-form.component.css']
})
export class SignupFormComponent implements OnInit {

  userform: FormGroup;
  userInfo: UserInfo = new UserInfo();
  
  constructor(private userService: UserService, private fb: FormBuilder ) { }

  ngOnInit() {
    this.userform = this.fb.group({
      'firstname' : new FormControl(this.userInfo.first_name, Validators.required),
      'lastname' : new FormControl(this.userInfo.last_name, Validators.required),
      'email' : new FormControl(this.userInfo.email, [Validators.required, Validators.email]),
      'password' : new FormControl(this.userInfo.password, [Validators.required, Validators.minLength(8)])
    })
  }

  onSubmit() {

    debugger;

    this.userInfo.user_id = 0;
    this.userInfo.first_name = this.userform.value.firstname;
    this.userInfo.last_name = this.userform.value.lastname;
    this.userInfo.email = this.userform.value.email;
    this.userInfo.password = this.userform.value.password;
    this.userInfo.is_active = true;

    
    this.userService.signUp(this.userInfo).subscribe(data => {

    }, err => {
      console.log(err);
    })
  }
}
