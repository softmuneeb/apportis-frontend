import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { UserToken } from '../UserToken';
import { HttpErrorResponse } from '@angular/common/http';
import { NotifierService } from "angular-notifier";
import { OrgService } from 'src/app/organization/org.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';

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
  showpwd: boolean = false;
  confshowpwd: boolean = false;
  type = "password";
  confirmtype = "password";
  userToken: UserToken = new UserToken();
  tokenIsValid: boolean = true;
  orgUrl: string = null;
  url: any;

  constructor(private userService: UserService,
    private router: Router,
    private route: ActivatedRoute,
    private notifier: NotifierService,
    private translateOrgSpecific: TranslateOrgSpecificPipe,
    private orgservice: OrgService) {
    this.url = window.location.hostname;
  }

  ngOnInit() {
    var cname = { "cname": this.url }
    this.orgservice.checkorgansiationtype(cname).subscribe((res: any) => {
      this.orgUrl = res.orgLogoUrl ? res.orgLogoUrl : '../../assets/apportis-new-logo.png';
    });
    this.route.queryParams.subscribe(params => {
      this.userToken.UserTokenId = params["token"];
    });
    this.userService.getUserToken(this.userToken.UserTokenId).subscribe(
      (data: any) => {
        this.tokenIsValid = true;
      },
      (err: HttpErrorResponse) => {
        this.tokenIsValid = false;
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

          if (err.status === 500) {
            this.notifier.notify('error', this.translateOrgSpecific.transform("InvitationExpired") + " " + this.translateOrgSpecific.transform("InvitationExpired2"));
          } else {
            this.notifier.notify('error', this.translateOrgSpecific.transform("SomethingWentWrongMsg"));
          }
        }
      );
    } else {
      this.notifier.notify('error', this.translateOrgSpecific.transform("PasswordsNotMatch"));
    }
  }
  showPassword() {
    this.showpwd = true;
    this.type = "input"

  }
  hidePassword() {
    this.showpwd = false;

    this.type = "password"

  }
  confirmHidePassword() {
    this.confshowpwd = false;
    this.confirmtype = "password"
  }
  confirmShowPassword() {
    this.confshowpwd = true;
    this.confirmtype = "input"
  }
}


