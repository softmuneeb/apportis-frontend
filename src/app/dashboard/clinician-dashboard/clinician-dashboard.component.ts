import { Component, OnInit } from '@angular/core';
import { AnnouncementService } from '../../announcement/announcement.service';
import { AnnouncementInfo } from '../../announcement/announcementInfo';
import { Router } from '@angular/router';
import { ReferralService } from 'src/app/referrals/referral.service';
import { UserService } from 'src/app/user/user.service';
import { Constants } from 'src/app/app.constants';
import { OrgService } from 'src/app/organization/org.service';

@Component({
  selector: 'app-clinician-dashboard',
  templateUrl: './clinician-dashboard.component.html',
  styleUrls: ['./clinician-dashboard.component.css']
})
export class ClinicianDashboardComponent implements OnInit {

  announcementList: AnnouncementInfo[];
  noAvailAnnouncement: boolean;
  referralList: any[] = [];

  constructor(private announcementService: AnnouncementService,
    private router: Router,
    private userService: UserService,
    private referralservice: ReferralService,
    private orgService: OrgService) { }

  ngOnInit() {
    this.getOrgType();
    this.getAnnouncementList();

  }

  getOrgType() {
    if (this.userService.IsCheckOrgType) {
      this.userService.OrgInfo.subscribe(info => {
        if (info) {
          this.getReferralList(info.organizationType);
        }
      });
    } else {
      this.orgService.getCurrentOrganizationDetails().subscribe(
        (data: any) => {
          this.getReferralList(data.organizationType);
        });
    }
  }


  getAnnouncementList() {
    this.announcementService.getAnnouncementList().subscribe(
      (data: any) => {
        this.announcementList = data;
        this.announcementList.length == 0 ? this.noAvailAnnouncement = true : this.noAvailAnnouncement = false;
      }
    );
  }

  getReferralList(orgType) {
    if (orgType == Constants.University || orgType == Constants.School) {
      // get top 10 referral list
      this.referralservice.getClinicianReferralList().subscribe(
        (data: any) => {
          this.referralList = data;
        }
      );
    }
  }

  onClickReferal(obj) {
    obj.referralType = obj.referralType.replace('&', 'and');
    if (obj.referralType == Constants.ReferralGrade6to8IssueCategory) {
      this.router.navigate(['/app/grade-6-8/view/', obj.encode_referral_id]);
    }
    else if (obj.referralType == Constants.ReferralGradePKto3IssueCategory) {
      this.router.navigate(['/app/grade-PK-3/view/', obj.encode_referral_id]);
    }
    else if(obj.referralType == Constants.ReferralGrade9to11IssueCategory){
      this.router.navigate(['/app/grade-9-11/view/', obj.encode_referral_id]);
    }
    else if(obj.referralType == Constants.ReferralGrade10to12IssueCategory){
      this.router.navigate(['/app/grade-10-12/view/', obj.encode_referral_id]);
    }
    else if (obj.referralType == Constants.TuffBagReferralType) {
      this.router.navigate(['/app/tuffbagreferral/view/', obj.encode_referral_id]);
    }
    else {
      this.router.navigate(['/app/grade-4-5/view/', obj.encode_referral_id]);
    }
  }

}
