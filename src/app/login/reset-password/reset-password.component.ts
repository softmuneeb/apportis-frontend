import { Component, OnInit } from '@angular/core';
import { UserInfo } from 'src/app/user/UserInfo';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { UserToken } from '../UserToken';
import { HttpErrorResponse } from '@angular/common/http';
import { NotifierService } from "angular-notifier";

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

  constructor(private userService: UserService, private router: Router, private route: ActivatedRoute,
    private notifier: NotifierService) { }

  ngOnInit() {
  }

  onSubmit() {
    this.userInfo.email = this.userEmail;
    this.userService.resetUserPassword(this.userInfo).subscribe(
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

  }

}
