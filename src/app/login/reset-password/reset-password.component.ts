import { Component, OnInit } from '@angular/core';
import { UserInfo } from 'src/app/user/UserInfo';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { NotifierService } from "angular-notifier";
import { OrgService } from 'src/app/organization/org.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Title } from '@angular/platform-browser';
import { Constants } from 'src/app/app.constants';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  userName: string;
  confirmEmail: string;
  tokenIsValid: boolean = false;
  orgUrl: string = null;
  url: any;
  userInfo: UserInfo = new UserInfo();
  clinicalOrgId: number = 0;
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  constructor(private userService: UserService, private router: Router, private route: ActivatedRoute, private translateOrgSpecific: TranslateOrgSpecificPipe,
    private notifier: NotifierService, private orgservice: OrgService, private titleService: Title) {
    this.url = window.location.hostname;
  }

  ngOnInit() {
    //set title
    this.titleService.setTitle("Reset Password" + " | "+this.translateOrgSpecific.transform("PageTitle"));
    var cname = { "cname": this.url }
    this.orgservice.checkorgansiationtype(cname).subscribe((res: any) => {
      this.orgUrl = res.orgLogoUrl ? res.orgLogoUrl : '../../assets/apportis-new-logo.png';
      this.clinicalOrgId = res.clinicalOrgId;
    });
  }

  onSubmit() {
    this.userInfo.userName = this.userName;
    this.userInfo.clinical_org_id = this.clinicalOrgId;
    this.userService.resetUserPassword(this.userInfo).subscribe(
      (data: any) => {
        this.router.navigate(["/redirect"]);
      },
      (err: HttpErrorResponse) => {
        if (err.status === 500) {
          this.notifier.notify('error', this.translateOrgSpecific.transform("InvitationExpiredOrAlreadyUsed"));
        }
       else if (err.status === 400) {
          this.notifier.notify('error', this.translateOrgSpecific.transform("UsernameNotAvailable"));
        }
        else {
          this.notifier.notify('error', this.translateOrgSpecific.transform("SomethingWentWrongMsg"));
        }
      }
    );
  }

}
