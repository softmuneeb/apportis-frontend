import { Component, OnInit } from '@angular/core';
import { UserInfo } from 'src/app/user/UserInfo';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { UserToken } from '../UserToken';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  userEmail: string;
  confirmEmail: string;
  tokenIsValid: boolean = false;
  
  userInfo: UserInfo = new UserInfo();

  constructor(private userService: UserService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit() {
  }

  onSubmit() {
    debugger;
    if (this.userEmail == this.confirmEmail) {
      this.userInfo.email = this.userEmail;
      this.userService.resetUserPassword(this.userInfo).subscribe(
        (data: any) => {
          this.router.navigate(["/signin"]);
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
      window.alert("Your passwords did not match. Pleae try again!")
    }
  }

}
