import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { Role } from 'src/app/common';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from 'src/app/user/user.service';
import { ReferralService } from '../referral.service';

@Component({
  selector: 'app-common-view',
  templateUrl: './common-view.component.html',
  styleUrls: ['./common-view.component.css']
})
export class CommonViewComponent implements OnInit {

  referralList: any[] = [];
  app_user_role: string;
  isClinician = false;
  searchText: any;
  isOrgAdmin = false;
  noRecordLabel: string;
  public currentpage: any;
  public direct_currentpage: any;
  public assigned_CurrentPage: any;
  deleteConfirm = false;
  itemTobeDeleted: any;

  constructor(
    private referralservice: ReferralService,
    private userService: UserService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService,
    private router: Router,
    private titleService: Title
  ) { }

  ngOnInit(): void {
    // set title
    this.titleService.setTitle(this.orgSpecificPipe.transform('ReferralForm') + ' | ' + this.orgSpecificPipe.transform('PageTitle'));
    this.userInfo();
  }

  userInfo() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.app_user_role = info.roles[0];
        this.isClinician = this.app_user_role == Role.Clinician ? true : false;
        this.isOrgAdmin = this.app_user_role == Role.OrgAdmin ? true : false;
        this.getReferralList('AssignedReferal');
      });
  }

  getReferralList(type: string) {
    this.searchText = '';
    this.referralList = [];
    this.referralservice.getReferralList(type, "All").subscribe((info: any) => {
      if (info) {
        if (info == 'No referal form') {
          this.noRecordLabel = this.orgSpecificPipe.transform('NoReferalForm');
        } else if (info.length == 0) {
          this.noRecordLabel = this.orgSpecificPipe.transform('NoRecordsFound');
        } else {
          this.referralList = info;
        }
      }
    });
  }

  viewReferral(obj) {
    obj.referralType = obj.referralType.replace('&', 'and');
    if (obj.referralType == Constants.ReferralGrade6to8IssueCategory) {
      this.router.navigate(['/app/grade-6-8/view/', obj.encode_referral_id, true]);
    } else if (obj.referralType == Constants.ReferralGradePKto3IssueCategory) {
      this.router.navigate(['/app/grade-PK-3/view/', obj.encode_referral_id, true]);
    } else if (obj.referralType == Constants.ReferralGrade10to12IssueCategory) {
      this.router.navigate(['/app/grade-10-12/view/', obj.encode_referral_id, true]);
    } else if (obj.referralType == Constants.ReferralGrade9to11IssueCategory) {
      this.router.navigate(['/app/grade-9-11/view/', obj.encode_referral_id, true]);
    } else {
      this.router.navigate(['/app/grade-4-5/view/', obj.encode_referral_id, true]);
    }
  }


}
