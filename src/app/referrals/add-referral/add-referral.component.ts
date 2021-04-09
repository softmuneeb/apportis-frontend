import { Component, ElementRef, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { Role } from 'src/app/common';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { SignUpInfo } from 'src/app/login/signup/SignupInfo';
import { OrgService } from 'src/app/organization/org.service';
import { PatientService } from 'src/app/patient/patient.service';
import { UserService } from 'src/app/user/user.service';
import { ReferralService } from '../referral.service';
import { referralModel } from '../referralModel';

@Component({
  selector: 'app-add-referral',
  templateUrl: './add-referral.component.html',
  styleUrls: ['./add-referral.component.css']
})
export class AddReferralComponent implements OnInit {

  case_question_block: any;
  signup_form_block: any;
  question_footer: any;
  is_others_check: boolean = false;
  answeroptionid: any;
  question_answer = [];
  othersReason: any;
  all_answered: boolean;
  appUserdata: any;
  referalTypeOthers: boolean = false;
  referralTypeOthersCode: number;
  MyselfTypeCode: number;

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
  signupInfo: referralModel = new referralModel();
  submitted: boolean = false;
  orgUrl: string = null;
  orgName: string = null;
  questionIds: any[] = [];
  newCaseQuestions: any = [];
  clinicList: any[] = [];
  orgid: number;
  referralTypes: any[] = [];
  studentList: any[] = [];
  gradeList: any[] = [];
  is_others_choice: boolean = false;
  question_array_length: number;
  count: number;
  is_last_que: boolean = false;
  is_prev_but: boolean = true;
  prev_clicked: boolean = false;
  is_answered: boolean = false;
  role: string;
  hidePatientList: boolean = false;
  ngOnInit(): void {
    //Formbuilder Init Form
    this.signupForm = this.fb.group({
      'location': new FormControl(this.signupInfo.location_id,),
      'client': new FormControl(this.signupInfo.client_id,),
      'whoamireferring': new FormControl(this.signupInfo.referred_by_cd,),
      'others': new FormControl(this.signupInfo.others,),
      'grade': new FormControl(this.signupInfo.studentGrade,),

    })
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
          console.log("this.cli", data);
        }
      });
  }

  public getReferralTypes() {
    this.referralService.getReferralTypes().subscribe(
      (data: any) => {
        if (data) {

          var found = data.filter(obj => obj.value == Constants.Other);
          this.referralTypeOthersCode = found[0].codeId;
          var Myselfound = data.filter(obj => obj.value == Constants.Myself);
          this.MyselfTypeCode = Myselfound[0].codeId;
          if (this.role != Role.Participants && this.role != Role.Patient)
            this.referralTypes = data.filter(obj => obj.value != Constants.Myself);

        }
        else {
          this.referralTypes = data;
        }
      });

  }

  public getStudentgradelist() {
    this.referralService.getStudentgradelist().subscribe(
      (data: any) => {
        if (data) {

          this.gradeList = data;

        }
      });

  }


  referralTypechange(event) {
    debugger;
    if (event.value == this.referralTypeOthersCode) {
      this.referalTypeOthers = true;
    }
    else {
      this.referalTypeOthers = false;;

    }
    if (event.value == this.MyselfTypeCode) {

      this.hidePatientList = true;
    }
    else {
      this.hidePatientList = false;
    }

  }

  GetDefaultQuestionAnswer(orgid) {
    debugger;
    this.userService.GetDefaultQuestionAnswer(orgid, true).subscribe((data: any) => {
      this.newCaseQuestions = data;
      this.question_array_length = this.newCaseQuestions.length;
      this.newCaseQuestions.forEach(element => {
        this.questionIds.push(element.issueQuestionId)
      });

    });
  }



  ShowQuestionNext() {
    // this.case_question_block.style.display = 'block';
    this.signup_form_block.style.display = 'none';
    this.callFunction()
  }





  // onChange(event) {
  //   const qid = event.event.issueQuestionId;
  //   const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
  //   if (found) {
  //     if (event.type == Constants.Radio) {
  //       this.question_answer.splice(this.question_answer.indexOf(found), 1);
  //       this.question_answer.push(event.event)
  //     }


  //     else if (event.type == Constants.Check) {
  //       if (event.event.isChecked) {
  //         this.question_answer.push(event.event)
  //         if (event.event.answerText == Constants.Other) {
  //           this.othersReason="";
  //         }
  //       }
  //       else {
  //         if (event.event.answerText == Constants.Other) {
  //           this.is_others_check = false;
  //         }
  //         const delFound = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerChoiceId == event.event.answerChoiceId);

  //         var index = this.question_answer.indexOf(delFound);
  //         this.question_answer.splice(index, 1);
  //       }
  //     }
  //   }
  //   else {
  //     this.question_answer.push(event.event)
  //   }
  //   const other_found = this.question_answer.find(ele => ele.answerText == Constants.Other);
  //   if (other_found) {
  //     this.is_others_check = true;
  //   }
  //   else {
  //     this.is_others_check = false;
  //   }

  //   this.checkAllQuestionAnswered(this.question_answer.length)
  // }
  onChange(event, ans) {
    debugger;
    if (event.type == Constants.TextAreaType) {


      this.is_answered = true;
      const qid = ans.issueQuestionId;
      const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
      if (found) {
        var index = this.question_answer.indexOf(found);
        this.question_answer[index].remarks = event.event;
      }
      else {
        var a = { isTextarea: true, remarks: event.event, issueQuestionId: ans.issueQuestionId };
        this.question_answer.push(a)

      }

    }
    else {


      if (event.event.answerText == Constants.Other) {
        this.is_others_choice = true;
      }


      const qid = event.event.issueQuestionId;
      const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
      if (event.type == Constants.Radio) {

        if (event.event.answerText != Constants.Other) {
          this.is_others_choice = false;
          this.othersReason = "";

        }
        this.is_answered = true;

        if (found) {
          this.question_answer.splice(this.question_answer.indexOf(found), 1);
          this.question_answer.push(event.event)
        }
        else {

          this.question_answer.push(event.event)
        }

      }

      else if (event.type == Constants.Check) {

        if (event.event.isChecked) {
          this.question_answer.push(event.event)
          this.is_answered = true;

        }

        else {
          var checkbox_datafind = this.question_answer.find(ele => ele.answerChoiceId == event.event.answerChoiceId);


          this.question_answer.splice(this.question_answer.indexOf(checkbox_datafind), 1);
          var answer_found = this.question_answer.find(ele => ele.issueQuestionId == qid);
          if (!answer_found) {

            this.is_answered = false;

          }


        }
        var others_answer_found = this.question_answer.find(ele => ele.issueQuestionId == event.event.issueQuestionId && ele.answerText == Constants.Other);
        if (!others_answer_found) {

          this.is_others_choice = false;
          this.othersReason = "";
        }
      }

    }

  }



  checkAllQuestionAnswered(answers_number) {
    var answered = true;
    this.questionIds.forEach(element => {
      const found = this.question_answer.find(ele => ele.issueQuestionId == element);
      if (found) {
        if (answered) {
          this.all_answered = true;
        }
        else {
          this.all_answered = false;
        }
      }
      else {
        this.all_answered = false;
        answered = false;
      }
    });
  }
  ///////////////////////////////////////////
  callFunction() {
    debugger
    this.signup_form_block.style.display = 'none';

    this.case_question_block = document.getElementsByClassName("case-question-div");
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

    }
    else {


      let found;
      // this.is_answered = true;
      var qid = this.newCaseQuestions[this.count - 1].issueQuestionId;
      found = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);

      if (!found) {
        this.is_others_choice = false;

        found = this.question_answer.find(ele => ele.issueQuestionId == qid);
      }
      const index = this.question_answer.indexOf(found)
      debugger;
      if (index != -1 && this.question_answer[index].remarks != "" && this.question_answer[index].answerText == Constants.Other) {


        this.is_others_choice = true;
        this.othersReason = this.question_answer[index].remarks;
      }
      else {
        this.is_others_choice = false;

      }


      this.prev_clicked = true;
      (this.case_question_block[this.count] as HTMLElement).style.display = 'none';
      this.count = this.count - 1
      if (this.count <= 0) {
        this.is_prev_but = true;

      }
      this.is_last_que = false;

      (this.case_question_block[this.count] as HTMLElement).style.display = 'block';
    }
  }

  next() {
    debugger;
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
      index = this.question_answer.indexOf(found)
      this.question_answer[index].remarks = this.othersReason
      this.is_others_choice = false;
    }
    this.othersReason = "";
    //


    // Next question already answered or not
    qid = this.newCaseQuestions[this.count + 1].issueQuestionId;
    // if(this.newCaseQuestions[this.count + 1].questiontypeCd == Constants.TextAreaType){
    //   this.is_answered = true;

    // }
    debugger;
    if (!this.newCaseQuestions[this.count + 1].isrequired) {
      this.is_answered = true;

    }


    found = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);
    if (!found) {
      found = this.question_answer.find(ele => ele.issueQuestionId == qid);
    }
    index = this.question_answer.indexOf(found)

    if (found) {

      this.is_answered = true;

      if (this.question_answer[index].remarks != "" && this.question_answer[index].answerText == Constants.Other) {
        this.is_others_choice = true;
        this.othersReason = this.question_answer[index].remarks;
      }
      else {
        this.is_others_choice = false;

      }
    }

    (this.case_question_block[this.count] as HTMLElement).style.display = 'none';
    this.is_prev_but = true;;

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
      var qid = this.newCaseQuestions[this.count].issueQuestionId;
      const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
      const index = this.question_answer.indexOf(found)
      this.question_answer[index].remarks = this.othersReason
    }
    this.submitted = true;
    if (this.signupForm.valid) {
      this.signupInfo.location_id = this.signupForm.value.location;
      if (this.role != Role.Participants && this.role != Role.Patient)
        this.signupInfo.client_id = this.signupForm.value.client;
      else {
        this.signupInfo.client_id = this.appUserdata.userId;

      }
      this.signupInfo.referred_by_cd = this.signupForm.value.whoamireferring;
      this.signupInfo.remarks = this.signupForm.value.others;
      this.signupInfo.studentGrade = this.signupForm.value.grade;

      // if (this.is_others_check) {
      //   const found = this.question_answer.find(ele => ele.answerText == Constants.Other);
      //   const index = this.question_answer.indexOf(found)
      //   this.question_answer[index].remarks = this.othersReason
      // }
      this.signupInfo.questionAndAnswer = this.question_answer

      this.referralService.saveReferral(this.signupInfo).subscribe(
        (data: any) => {
          if (data) {
            this.closeModal();
          }
        });

    }


  }
  locationChange(event) {
    this.referralService.getpatientListByClinicId(event.value).subscribe(
      (data: any) => {
        if (data) {
          this.studentList = data;
        }
      });

  }

  getuserDetails() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.role = info.roles[0];
        this.appUserdata = info;
        console.log(this.appUserdata)
        this.getReferralTypes();



      });
  }
  closeModal() {
    this.activeModal.close('Modal Closed');
  }

}
