import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { UserToken } from '../UserToken';
import { HttpErrorResponse } from '@angular/common/http';
import { UserInfo } from 'src/app/user/UserInfo';

@Component({
  selector: 'app-new-password',
  templateUrl: './new-password.component.html',
  styleUrls: ['./new-password.component.css']
})
export class NewPasswordComponent implements OnInit {

  invitationForm: FormGroup;
  newPassword: string;
  confirmPassword: string;
  submitted: boolean = false;

  userToken: UserToken = new UserToken();
  tokenIsValid: boolean;

  constructor(private userService: UserService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.userToken.UserTokenId = params["token"];
    });
    this.userService.getUserToken(this.userToken.UserTokenId).subscribe(
      (data: any) => {
        this.tokenIsValid = true;
      }
    )
  }

  onSubmit() {
    debugger;
    if (this.newPassword == this.confirmPassword) {
      this.userToken.password = this.newPassword;
      this.userService.setUserPassword(this.userToken).subscribe(
        (data: any) => {
          this.router.navigate(["/redirect"]);  
        },
        (err: HttpErrorResponse) => {
          if (err.status === 500) {
            window.alert('Invitation Expired or Already Used.');
          } else {
            window.alert("oops, something went wrong. Please try again later");
          }
        }
      );
    } else {
      window.alert("Your passwords did not match. Pleas try again!")
    }
  }
}


