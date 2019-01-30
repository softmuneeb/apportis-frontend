import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { UserToken } from '../UserToken';
import { HttpErrorResponse } from '@angular/common/http';
import { UserInfo } from 'src/app/user/UserInfo';
import { NotifierService } from "angular-notifier";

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

  constructor(private userService: UserService, 
    private router: Router, 
    private route: ActivatedRoute,
    private notifier: NotifierService) { }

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
    if (this.newPassword == this.confirmPassword) {
      this.userToken.password = this.newPassword;
      this.userService.setUserPassword(this.userToken).subscribe(
        (data: any) => {
          this.router.navigate(["/redirect"]);  
        },
        (err: HttpErrorResponse) => {
          this.notifier.getConfig().behaviour.autoHide = false;
          if (err.status === 500) {
            this.notifier.notify('error', 'Invitation Expired or Already Used.');
            //window.alert('Invitation Expired or Already Used.');
          } else {
            this.notifier.notify('error', 'oops, something went wrong. Please try again later');
            //window.alert("oops, something went wrong. Please try again later");
          }
        }
      );
    } else {
      this.notifier.notify('error', 'Your passwords did not match. Please try again!');
      //window.alert("Your passwords did not match. Pleas try again!")
    }
  }
}


