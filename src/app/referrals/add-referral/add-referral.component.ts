import { Component, ElementRef, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { SignUpInfo } from 'src/app/login/signup/SignupInfo';
import { OrgService } from 'src/app/organization/org.service';
import { PatientService } from 'src/app/patient/patient.service';
import { UserService } from 'src/app/user/user.service';

@Component({
  selector: 'app-add-referral',
  templateUrl: './add-referral.component.html',
  styleUrls: ['./add-referral.component.css']
})
export class AddReferralComponent implements OnInit {

  case_question_block: any;
  signup_form_block: any;
  is_others_check: boolean = false;
  answeroptionid: any;
  question_answer = [];
  othersReason: any;
  no_of_questio: any;
  all_answered: boolean;
  appUserdata:any;
  constructor(  
     private fb: FormBuilder
    , private userService: UserService
    , private router: Router
    , private notifier: NotifierService
    , private orgservice: OrgService
    , private patientService: PatientService
    , private elementRef: ElementRef
    , private orgspecificpipe: TranslateOrgSpecificPipe
    ) { }
    signupForm: FormGroup;
  signupInfo: SignUpInfo = new SignUpInfo();
  submitted: boolean = false;
  orgUrl: string = null;
  orgName: string = null;
  questionIds: any[] = [];
  eligibilityQuestionAnswer: any = [];
  Countylist: any;
  orgid: number;

  ngOnInit(): void {
        //Formbuilder Init Form
        this.signupForm = this.fb.group({
          'firstName': new FormControl(this.signupInfo.firstName,),
          'lastName': new FormControl(this.signupInfo.lastName, ),
        })
    this.GetDefaultQuestionAnswer(129);
    this.case_question_block = this.elementRef.nativeElement.querySelector('.case-question-div');
    this.signup_form_block = this.elementRef.nativeElement.querySelector('.signup-form-div');

  }
  get f() { return this.signupForm.controls; }

  GetDefaultQuestionAnswer(orgid) {
    this.userService.GetDefaultQuestionAnswer(129,true).subscribe((data: any) => {
      this.eligibilityQuestionAnswer = data;
      this.no_of_questio = this.eligibilityQuestionAnswer.length;
      this.eligibilityQuestionAnswer.forEach(element => {
        this.questionIds.push(element.issueQuestionId)
      });

    });
  }
  getCountyDetails(orgid) {
    this.userService.getcountyDetails(orgid).subscribe((data: any) => {
      this.Countylist = data;

    });
  }
  //find Age
  onValueChange(event) {

  }

  Next() {
    this.case_question_block.style.display = 'block';
    this.signup_form_block.style.display = 'none';
  }

  prev() {
    this.case_question_block.style.display = 'none';
    this.signup_form_block.style.display = 'block';
  }



  onChange(event) {
    const qid = event.event.issueQuestionId;
    const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
    if (found) {
      if (event.type == Constants.Radio) {
        this.question_answer.splice(this.question_answer.indexOf(found), 1);
        this.question_answer.push(event.event)
      }


      else if (event.type == Constants.Check) {
        if (event.event.isChecked) {
          this.question_answer.push(event.event)
          if (event.event.answerText == Constants.Other) {
            this.othersReason="";
          }
        }
        else {
          if (event.event.answerText == Constants.Other) {
            this.is_others_check = false;
          }
          const delFound = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerChoiceId == event.event.answerChoiceId);

          var index = this.question_answer.indexOf(delFound);
          this.question_answer.splice(index, 1);
        }
      }
    }
    else {
      this.question_answer.push(event.event)
    }
    const other_found = this.question_answer.find(ele => ele.answerText == Constants.Other);
    if (other_found) {
      this.is_others_check = true;
    }
    else {
      this.is_others_check = false;
    }

    this.checkAllQuestionAnswered(this.question_answer.length)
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

  onSubmit() {
    this.submitted = true;
    if (this.signupForm.valid) {
      this.signupInfo.orgId = this.orgid
      this.signupInfo.firstName = this.signupForm.value.firstName;
      this.signupInfo.lastName = this.signupForm.value.lastName;
      this.signupInfo.email = this.signupForm.value.email;
      this.signupInfo.phoneNumber = this.signupForm.value.phoneNumber;
      this.signupInfo.dob = this.signupForm.value.dob;
      if (this.is_others_check) {
        const found = this.question_answer.find(ele => ele.answerText == Constants.Other);
        const index = this.question_answer.indexOf(found)
        this.question_answer[index].remarks = this.othersReason
      }
      this.signupInfo.questionAndAnswer = this.question_answer

      // this.userService.SignupUser(this.signupInfo).subscribe((data: any) => {
      //   if (data == this.orgspecificpipe.transform("Success")) {
      //     this.notifier.notify('success', this.orgspecificpipe.transform("YourInformationHasBeenSaved"));
      //     this.router.navigate(['/signin']);
      //   }
      //   else if (data == this.orgspecificpipe.transform("Exists")) {
      //     this.notifier.notify('error', this.orgspecificpipe.transform("EmailAlreadyExists"));
      //   }
      // });
    }
  }

}
