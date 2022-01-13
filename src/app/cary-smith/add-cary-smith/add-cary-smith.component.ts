
  import { Component, ElementRef, OnInit } from '@angular/core';
  import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
  import { Router } from '@angular/router';
  import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
  import { NotifierService } from 'angular-notifier';
  import { Constants } from 'src/app/app.constants';
  import { Role } from 'src/app/common';
  import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
  import { OrgService } from 'src/app/organization/org.service';
  import { ReferralService } from 'src/app/referrals/referral.service';
  import { ReferralModel } from 'src/app/referrals/referralModel';
  import { UserService } from 'src/app/user/user.service';
  

  @Component({
    selector: 'app-add-cary-smith',
    templateUrl: './add-cary-smith.component.html',
    styleUrls: ['./add-cary-smith.component.css']
  })
  export class AddCarySmithComponent implements OnInit {
  
    case_question_block: any;
        signup_form_block: any;
        question_footer: any;
        is_others_check = false;
        answeroptionid: any;
        question_answer = [];
        othersReason: string;
        all_answered: boolean;
        appUserdata: any;
        referalTypeOthers = false;
        referralTypeOthersCode: number;
        MyselfTypeCode: number;
        clinicianList: any[] = [];
        constructor(
          private fb: FormBuilder
          , private userService: UserService
          , private router: Router
          , private notifier: NotifierService
          , private orgservice: OrgService
          , private referralService: ReferralService
          , private elementRef: ElementRef
          , private orgspecificpipe: TranslateOrgSpecificPipe,
          public activeModal: NgbActiveModal
        ) { }
        signupForm: FormGroup;
        referralInfo: ReferralModel = new ReferralModel();
        submitted = false;
        orgUrl: string = null;
        orgName: string = null;
        questionIds: any[] = [];
        newCaseQuestions: any = [];
        clinicList: any[] = [];
        orgid: number;
        referralTypes: any[] = [];
        studentList: any[] = [];
        gradeList: any[] = [];
        is_others_choice = false;
        question_array_length = 0;
        count = 0;
        is_last_que = false;
        is_prev_but = true;
        prev_clicked = false;
        is_answered = false;
        role: string;
        hidePatientList = true;
        isClient = false;
        ngOnInit(): void {
          // Formbuilder Init Form
          this.signupForm = this.fb.group({
            'location': new FormControl(this.referralInfo.location_id),
            'client': new FormControl(this.referralInfo.client_id),
            'whoamireferring': new FormControl(this.referralInfo.referred_by_cd),
            'others': new FormControl(this.referralInfo.others),
            'grade': new FormControl(this.referralInfo.studentGrade),
            'firstname': new FormControl(this.referralInfo.firstName),
            'lastname': new FormControl(this.referralInfo.lastName),
      
      
          });
          this.getuserDetails();
          this.orgDetails();
          this.GetclinicList();
          this.getStudentgradelist();
          // this.case_question_block = this.elementRef.nativeElement.querySelector('.case-question-div');
      
          this.signup_form_block = this.elementRef.nativeElement.querySelector('.signup-form-div');
      
          this.question_footer = this.elementRef.nativeElement.querySelector('.question-footer');
        }
        get f() { return this.signupForm.controls; }
      
      
      
        public orgDetails() {
          this.orgservice.getCurrentOrganizationDetails().subscribe(
            (data: any) => {
              if (data) {
                this.GetDefaultQuestionAnswer(data.clinicalOrgId);
      
              }
            });
        }
        public GetclinicList() {
          this.referralService.getClinicList().subscribe(
            (data: any) => {
              if (data) {
                this.clinicList = data;
              }
            });
        }
      
        public getReferralTypes() {
          this.referralService.getReferralTypes().subscribe(
            (data: any) => {
              if (data) {
      
                const found = data.filter(obj => obj.value == Constants.Other);
                this.referralTypeOthersCode = found[0].codeId;
                const Myselfound = data.filter(obj => obj.value == Constants.Myself);
                this.MyselfTypeCode = Myselfound[0].codeId;
                if (!this.isClient) {
                  this.referralTypes = data.filter(obj => obj.value != Constants.Myself);
                  this.hidePatientList = false;
                } else {
                  this.referralTypes = data.filter(obj => obj.value == Constants.Myself);
                  this.signupForm.get('whoamireferring').patchValue(this.MyselfTypeCode);
                  this.referralTypechange(this.MyselfTypeCode);
                }
      
      
              }
      
            });
      
        }
      
        public getStudentgradelist() {
          this.referralService.getStudentgradelist(Constants.ReferralGrade9to11IssueCategory).subscribe(
            (data: any) => {
              if (data) {
      
                this.gradeList = data;
      
              }
            });
      
        }
      
      
        referralTypechange(event) {
      
          if (event == this.referralTypeOthersCode) {
            this.referalTypeOthers = true;
          } else {
            this.referalTypeOthers = false;
            this.signupForm.get('others').patchValue(' ');
          }
          if (event == this.MyselfTypeCode) {
      
            this.hidePatientList = true;
            this.signupForm.get('client').patchValue(this.appUserdata.userId);
      
          } else {
            this.hidePatientList = false;
          }
      
        }
      
        GetDefaultQuestionAnswer(orgid) {
          this.userService.GetDefaultQuestionAnswer(orgid, true, Constants.ReferralGrade9to11IssueCategory).subscribe((data: any) => {
            this.newCaseQuestions = data;
            this.question_array_length = this.newCaseQuestions.length;
            this.newCaseQuestions.forEach(element => {
              this.questionIds.push(element.issueQuestionId);
            });
      
          });
        }
        getClinicianList(clinicId) {
          this.orgservice.getMappingClinicianList([clinicId]).subscribe((info: any) => {
            if (info) {
              this.clinicianList = info;
            }
          });
      
        }
      
        ShowQuestionNext() {
          this.signup_form_block.style.display = 'none';
          this.callFunction();
        }
      
        onChange(event, ans) {
          if (event.type == Constants.TextAreaType) {
            this.is_answered = true;
            const qid = ans.issueQuestionId;
            const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
            if (found) {
              const index = this.question_answer.indexOf(found);
              this.question_answer[index].remarks = event.event;
            } else {
              const a = { isTextarea: true, remarks: event.event, issueQuestionId: ans.issueQuestionId };
              this.question_answer.push(a);
      
            }
      
          } else {
            if (event.event.answerText == Constants.Other) {
              this.is_others_choice = true;
            }
      
      
            const qid = event.event.issueQuestionId;
            const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
            if (event.type == Constants.Radio) {
      
              if (event.event.answerText != Constants.Other) {
                this.is_others_choice = false;
                this.othersReason = '';
      
              }
              this.is_answered = true;
      
              if (found) {
                this.question_answer.splice(this.question_answer.indexOf(found), 1);
                this.question_answer.push(event.event);
              } else {
      
                this.question_answer.push(event.event);
              }
      
            } else if (event.type == Constants.Check) {
      
              if (event.event.isChecked) {
                this.question_answer.push(event.event);
                this.is_answered = true;
      
              } else {
                const checkbox_datafind = this.question_answer.find(ele => ele.answerChoiceId == event.event.answerChoiceId);
                this.question_answer.splice(this.question_answer.indexOf(checkbox_datafind), 1);
                const answer_found = this.question_answer.find(ele => ele.issueQuestionId == qid);
                if (!answer_found) {
      
                  this.is_answered = false;
      
                }
              }
              const others_answer_found = this.question_answer.find(ele => ele.issueQuestionId ==
                event.event.issueQuestionId && ele.answerText == Constants.Other);
              if (!others_answer_found) {
      
                this.is_others_choice = false;
                this.othersReason = '';
              }
            }
      
          }
      
        }
      
      
      
        checkAllQuestionAnswered(answers_number) {
          let answered = true;
          this.questionIds.forEach(element => {
            const found = this.question_answer.find(ele => ele.issueQuestionId == element);
            if (found) {
              if (answered) {
                this.all_answered = true;
              } else {
                this.all_answered = false;
              }
            } else {
              this.all_answered = false;
              answered = false;
            }
          });
        }
        ///////////////////////////////////////////
        callFunction() {
          this.signup_form_block.style.display = 'none';
      
          this.case_question_block = document.getElementsByClassName('case-question-div');
          if (this.question_array_length == 1) {
            this.is_last_que = true;
            this.is_prev_but = false;
          }
          (this.case_question_block[0] as HTMLElement).style.display = 'block';
          this.question_footer.style.display = 'block';
          this.count = 0;
      
        }
        prev() {
          if (this.count == 0) {
            this.signup_form_block.style.display = ' block';
            (this.case_question_block[0] as HTMLElement).style.display = 'none';
            this.question_footer.style.display = 'none';
      
          } else {
            let found;
            const qid = this.newCaseQuestions[this.count - 1].issueQuestionId;
            found = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);
      
            if (!found) {
              this.is_others_choice = false;
      
              found = this.question_answer.find(ele => ele.issueQuestionId == qid);
            }
            const index = this.question_answer.indexOf(found);
      
            if (index != -1 && this.question_answer[index].remarks != '' && this.question_answer[index].answerText == Constants.Other) {
      
      
              this.is_others_choice = true;
              this.othersReason = this.question_answer[index].remarks;
            } else {
              this.is_others_choice = false;
      
            }
      
      
            this.prev_clicked = true;
            (this.case_question_block[this.count] as HTMLElement).style.display = 'none';
            this.count = this.count - 1;
            if (this.count <= 0) {
              this.is_prev_but = true;
      
            }
            this.is_last_que = false;
      
            (this.case_question_block[this.count] as HTMLElement).style.display = 'block';
          }
        }
      
        next() {
      
          let found;
          let index;
          let qid;
          this.is_answered = false;
          this.prev_clicked = false;
      
          // Save Other remarks
          if (this.is_others_choice) {
            qid = this.newCaseQuestions[this.count].issueQuestionId;
            found = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);
            if (!found) {
              found = this.question_answer.find(ele => ele.issueQuestionId == qid);
            }
            index = this.question_answer.indexOf(found);
            this.question_answer[index].remarks = this.othersReason;
            this.is_others_choice = false;
          }
          this.othersReason = '';
          //
      
      
          // Next question already answered or not
          qid = this.newCaseQuestions[this.count + 1].issueQuestionId;
      
          if (!this.newCaseQuestions[this.count + 1].isrequired) {
            this.is_answered = true;
      
          }
      
      
          found = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);
          if (!found) {
            found = this.question_answer.find(ele => ele.issueQuestionId == qid);
          }
          index = this.question_answer.indexOf(found);
      
          if (found) {
      
            this.is_answered = true;
      
            if (this.question_answer[index].remarks != '' && this.question_answer[index].answerText == Constants.Other) {
              this.is_others_choice = true;
              this.othersReason = this.question_answer[index].remarks;
            } else {
              this.is_others_choice = false;
      
            }
          }
      
          (this.case_question_block[this.count] as HTMLElement).style.display = 'none';
          this.is_prev_but = true;
      
          this.count = this.count + 1;
          if (this.count == this.question_array_length - 1) {
            this.is_last_que = true;
          }
          if (this.count < this.question_array_length) {
            (this.case_question_block[this.count] as HTMLElement).style.display = 'block';
          }
      
      
        }
      
      
        submit() {
      
          if (this.is_others_choice) {
            const qid = this.newCaseQuestions[this.count].issueQuestionId;
            const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
            const index = this.question_answer.indexOf(found);
            this.question_answer[index].remarks = this.othersReason;
          }
          this.submitted = true;
          if (this.signupForm.valid) {
            this.referralInfo.location_id = this.signupForm.value.location;
            this.referralInfo.client_id = this.signupForm.value.client;
            // this.referralInfo.clinicianId = this.signupForm.value.clinician;
            this.referralInfo.referred_by_cd = this.signupForm.value.whoamireferring;
            if (this.referalTypeOthers) {
              this.referralInfo.remarks = this.signupForm.value.others;
            } else {
              this.referralInfo.remarks = '';
      
            }
            this.referralInfo.studentGrade = this.signupForm.value.grade;
            this.referralInfo.questionAndAnswer = this.question_answer;
            this.referralInfo.formName = Constants.ReferralGrade9to11IssueCategory;
            this.referralInfo.firstName = this.signupForm.value.firstname;
            this.referralInfo.lastName = this.signupForm.value.lastname;
      
            this.referralService.saveReferral(this.referralInfo).subscribe(
              (data: any) => {
                if (data) {
                  this.activeModal.close();
                  this.notifier.notify('success', this.orgspecificpipe.transform('ReferralSaved'));
                }
              });
      
          }
      
      
        }
      
      
        getuserDetails() {
          this.userService.getUserInfo().subscribe(
            (info: any) => {
              this.role = info.roles[0];
              if (this.role != Role.Participants && this.role != Role.Patient) {
                this.isClient = false;
              } else {
                this.isClient = true;
              }
              this.appUserdata = info;
              this.getReferralTypes();
            });
        }
        closeModal() {
          this.activeModal.close('Closed');
        }
      
      }