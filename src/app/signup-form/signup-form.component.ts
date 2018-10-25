import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-signup-form',
  templateUrl: './signup-form.component.html',
  styleUrls: ['./signup-form.component.css']
})
export class SignupFormComponent implements OnInit {

  public firstName: string;
  public lastName: string;
  public email: string;
  public password: string;

  constructor(private userService: UserService ) { }

  ngOnInit() {
  }

  onSubmit() {
    this.userService.signUp(this.firstName, this.lastName, this.email, this.password).subscribe(data => {

    }, err => {
      console.log(err);
    })
  }
}
