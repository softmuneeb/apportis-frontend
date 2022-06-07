import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Constants } from 'src/app/app.constants';
import { PrimaryElementaryReferralFormService } from 'src/app/primary-elementary-referral-form/primary-elementary-referral-form.service';
import { ReferralService } from 'src/app/referrals/referral.service';
import { UserService } from 'src/app/user/user.service';

@Component({
  selector: 'app-view-intermediate',
  templateUrl: './view-intermediate-referral-form.component.html',
  styleUrls: ['./view-intermediate-referral-form.component.css']
})
export class ViewIntermediateReferralFormComponent implements OnInit {

  constructor(private route: ActivatedRoute, private router: Router
    , private referralservice: ReferralService,
    private foxreferralservice: PrimaryElementaryReferralFormService, private userservice: UserService) { }

  referralId = 0;
  userDoclist: any[] = [];
  dob: any;
  delete_content_name: string;
  userId: any = 0;
  countylist: any;
  county: number;
  Defaultcaseid: number;
  newCaseQuestions: any[] = [];
  GeneralQuestions: any[] = [];
  is_general_answered = false;
  question_answer: any[] = [];
  is_others_choice = false;
  othersReason = '';
  whoamReferring: any;


  // general-tab
  general_question_answer: any[] = [];
  general_is_answered = false;
  is_gen_others_choice = false;
  GenothersReason: any;

  // ForTopmenu
  referralInfo: any;
  ShowDetails = false;
  location: any;
  phone: any;
  defaultImageUrl = 'assets/images/Profile-icon-withoutname.png';
  student: any;
  grade: any;
  profileimgurl: string;
  is_image_available = false;
  isCommonview = false;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['referralId'] != undefined && params['referralId'] != null) {
        this.userservice.decode(params['referralId']).subscribe(data => {
          this.referralId = Number(data);
          if (this.referralId > 0) {
            this.getReferralOuestions();
            this.getReferalInfo();
          }
        });
      }
      if (params['iscommon']) {
        this.isCommonview = true
      }
      else {
        this.isCommonview = false

      }
    });
  }

  getReferalInfo() {
    this.referralservice.referralInfo(this.referralId).subscribe((info: any) => {
      if (info) {
        this.referralInfo = info;
        this.student = info.firstName + ' ' + info.lastName;
        this.grade = info.studentGradevalue;
        this.location = info.clinicName;
        this.profileimgurl = info.imageLink;
        if (info.remarks != '' && info.remarks != undefined) {
          this.othersReason = info.remarks;
        }
        this.whoamReferring = info.referaltype;
        if (info.imageLink != '') {
          this.is_image_available = true;
        }
        this.phone = info.phone;
      }
    });
  }

  getReferralOuestions() {
    this.referralservice.getReferralOuestions(this.referralId, Constants.ReferralGrade4to5IssueCategory).subscribe((info: any) => {
      if (info) {
        this.GeneralQuestions = info;
        this.ShowDetails = true;
      }
    });
  }

  backToList() {
    if(!this.isCommonview){
      this.router.navigate(['/app/grade-4-5/list']);

    }
    else{
      this.router.navigate(['app/referral/view-all']);

    }

  }


}
