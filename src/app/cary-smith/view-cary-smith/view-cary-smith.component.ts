import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Constants } from 'src/app/app.constants';
import { ReferralService } from 'src/app/referrals/referral.service';
import { UserService } from 'src/app/user/user.service';
@Component({
  selector: 'app-view-cary-smith',
  templateUrl: './view-cary-smith.component.html',
  styleUrls: ['./view-cary-smith.component.css']
})
export class ViewCarySmithComponent implements OnInit {
 
    constructor(private route: ActivatedRoute, private router: Router
      , private referralservice: ReferralService,
        private userservice: UserService) { }
  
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
      debugger;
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
      this.referralservice.getReferralOuestions(this.referralId, Constants.ReferralGrade9to11IssueCategory).subscribe((info: any) => {
        if (info) {
          this.GeneralQuestions = info;
          if (this.newCaseQuestions.length > 0) {
            this.is_general_answered = true;
          }
          // Below foreach for save allready answered questions to question_answer array
          // elementanswer== 0 means ,question have multipile answers(checkbox type)
          // elementanswer= null means ,question not answered(client created cases)
  
          this.GeneralQuestions.forEach(element => {
            if (element.answer != null && element.answer != '') {
              if (element.answer == 0) {
                let index = 0; // index of checkbox answerlist
                element.checkboxAnswerChoiceIdList.forEach(obj => {
                  const sub_found = element.answerChoice.find(ele => ele.answerChoiceId == obj);
                  let a;
                  if (sub_found && sub_found.isShow && sub_found.subAnswerId > 0) {
                    a = {
                      answer: element.answer, 'answerChoiceId': obj, 'answerText': element.checkboxAnswerTextList[index],
                      'issueQuestionId': element.issueQuestionId, 'remarks': element.checkboxRemarkList[index],
                      'isChecked': true, 'subAnswerId': sub_found.subAnswerId, isSublevel: true
                    };
                  } else {
                    a = {
                      answer: element.answer, 'answerChoiceId': obj, 'answerText': element.checkboxAnswerTextList[index],
                      'issueQuestionId': element.issueQuestionId, 'remarks': element.checkboxRemarkList[index],
                      'isChecked': true
                    };
                  }
                  this.general_question_answer.push(a);
                  index++;
                });
                this.general_is_answered = true;
              } else {
                const sub_found = element.answerChoice.find(ele => ele.answerChoiceId == element.answer);
                let arr;
                if (sub_found && sub_found.isShow && sub_found.subAnswerId > 0) {
                  if (sub_found.subAnswerString == Constants.Other) {
                    arr = {
                      answer: element.answer, 'answerChoiceId': element.answer, 'answerText': element.answerText,
                      'issueQuestionId': element.issueQuestionId, 'remarks': element.remarks,
                      'subAnswerId': sub_found.subAnswerId,
                      isSublevel: true, 'subAnswerString': sub_found.subAnswerString,
                      'subAnswerRemarks': sub_found.subAnswerRemarks
                    };
                  } else {
                    arr = {
                      answer: element.answer, 'answerChoiceId': element.answer,
                      'answerText': element.answerText, 'issueQuestionId': element.issueQuestionId,
                      'remarks': element.remarks, 'subAnswerId': sub_found.subAnswerId,
                      isSublevel: true
                    };
                  }
                } else {
                  arr = {
                    answer: element.answer, 'answerChoiceId': element.answer,
                    'answerText': element.answerText,
                    'issueQuestionId': element.issueQuestionId, 'remarks': element.remarks
                  };
                }
                this.general_question_answer.push(arr);
              }
              this.general_is_answered = true;
            }
          });
  
          // below code for question type radio buttons answer binding
          if (this.GeneralQuestions[0].questiontypeCd == Constants.RadioButtonType) {
            const qid = this.GeneralQuestions[0].issueQuestionId;
            let found = this.general_question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);
            if (!found) {
              this.is_gen_others_choice = false;
            }
            if (!found) {
              found = this.general_question_answer.find(ele => ele.issueQuestionId == qid);
            }
            const index = this.general_question_answer.indexOf(found);
            if (this.general_question_answer[index].remarks != '' && this.general_question_answer[index].answerText == Constants.Other) {
              this.is_gen_others_choice = true;
              this.GenothersReason = this.general_question_answer[index].remarks;
            } else {
              this.is_gen_others_choice = false;
            }
          } else if (this.GeneralQuestions[0].questiontypeCd == Constants.CheckBoxQuestion) {
            // Question type CheckBox, answer binding
            const question_id = this.GeneralQuestions[0].issueQuestionId;
            const other_found = this.general_question_answer.find(ele => ele.issueQuestionId == question_id
              && ele.answerText == Constants.Other);
            if (other_found) {
              this.is_gen_others_choice = true;
              this.GenothersReason = other_found.remarks;
            }
          }
          this.ShowDetails = true;
        }
      });
    }
  
    backToList() {
      if (!this.isCommonview) {
        this.router.navigate(['/app/carysmithreferrals/list']);
  
      }
      else {
        this.router.navigate(['app/referrals/view-all']);
  
      }
  
    }
  }
  
