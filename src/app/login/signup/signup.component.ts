import { Component, OnInit, ElementRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserService } from 'src/app/user/user.service';
import { environment } from 'src/environments/environment';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { SignUpInfo } from './SignupInfo';
import { NotifierService } from 'angular-notifier';
import { Router } from '@angular/router';
import { OrgService } from 'src/app/organization/org.service';
import { PatientService } from 'src/app/patient/patient.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Constants } from 'src/app/app.constants';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
})
export class SignupComponent implements OnInit {
  age: number;
  case_question_block: any;
  signup_form_block: any;
  is_others_check: boolean = false;
  answeroptionid: any;
  question_answer = [];
  othersReason: any;
  no_of_questio: any;
  all_answered: boolean;
  county_id: number = 0;
  constructor(private http: HttpClient
    , private fb: FormBuilder
    , private userService: UserService
    , private router: Router
    , private notifier: NotifierService
    , private orgservice: OrgService
    , private patientService: PatientService,
    private elementRef: ElementRef,
    private orgspecificpipe: TranslateOrgSpecificPipe

  ) {
    this.getIpAddress();
    this.url = window.location.hostname;

  }
  url: any;
  ipAddress: any;
  signupForm: FormGroup;
  signupInfo: SignUpInfo = new SignUpInfo();
  submitted: boolean = false;
  orgUrl: string = null;
  orgName: string = null;
  questionIds: any[] = [];
  // IssueCategory: any = [];
  eligibilityQuestionAnswer: any = [];
  Countylist: any;

  orgid: number;
  ngOnInit() {
    this.case_question_block = this.elementRef.nativeElement.querySelector('.case-question-div');
    this.signup_form_block = this.elementRef.nativeElement.querySelector('.signup-form-div');

    //Display Logo
    var cname = { "cname": this.url }
    this.orgservice.checkorgansiationtype(cname).subscribe((res: any) => {
      console.log("res", res);
      this.orgUrl = res.orgLogoUrl ? res.orgLogoUrl : '../../assets/apportis-new-logo.png';
      this.orgid = res.clinicalOrgId;
      this.GetDefaultQuestionAnswer(this.orgid);
      this.getCountyDetails(this.orgid);


    });

    //Formbuilder Init Form
    this.signupForm = this.fb.group({
      'firstName': new FormControl(this.signupInfo.firstName, [Validators.required]),
      'lastName': new FormControl(this.signupInfo.lastName, [Validators.required]),
      'phoneNumber': new FormControl(this.signupInfo.phoneNumber,),
      'email': new FormControl(this.signupInfo.email, [Validators.required, Validators.email]),
      // 'age': new FormControl(this.signupInfo.age,),
      'dob': new FormControl(this.signupInfo.dob, [Validators.required]),



    })
  }
  get f() { return this.signupForm.controls; }
  // GetIssueCategoryList() {
  //   this.userservice.getNeedAssistanceIssueCategory(this.orgid).subscribe((data: any) => {
  //     this.IssueCategory = data;
  //     console.log("issue", this.IssueCategory)
  //   });
  // }

  //EligibilityQuestionAnswer

  GetDefaultQuestionAnswer(orgid) {
    this.userService.GetDefaultQuestionAnswer(orgid).subscribe((data: any) => {
      this.eligibilityQuestionAnswer = data;
      console.log("data", data)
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
    //   this.age = 0;
    //   if (event) {
    //     const today = new Date();
    //     const birthDate = new Date(event);
    //     this.age = today.getFullYear() - birthDate.getFullYear();
    //     const Month = today.getMonth() - birthDate.getMonth();
    //     if (Month < 0 || (Month === 0 && today.getDate() < birthDate.getDate())) {
    //       this.age--;
    //     }
    //   }
    //   this.signupForm.patchValue({
    //     'age': this.age
    //   });
  }


  Next() {

    this.case_question_block.style.display = 'block';
    this.signup_form_block.style.display = 'none';
  }

  prev() {
    this.case_question_block.style.display = 'none';
    this.signup_form_block.style.display = 'block';
  }

  public getIpAddress() {
    this.http.get<{ ip: string }>(environment.ipaddress)
      .subscribe(data => {
        this.ipAddress = data.ip;
        this.userService.setIpaddress(this.ipAddress);
      })



  }

  onChange(event) {
    debugger;

    const qid = event.event.issueQuestionId;
    const found = this.question_answer.find(ele => ele.issueQuestionId == qid);



    if (found) {
      if (event.type == Constants.Radio) {
        this.question_answer.splice(this.question_answer.indexOf(found), 1);
        this.question_answer.push(event.event)
      }
      else if (event.type == Constants.Check) {
        debugger;

        if (event.event.isChecked) {
          this.question_answer.push(event.event)

        }

        else {
          if (event.event.answerText == Constants.Other) {
            this.is_others_check = false;

          }
          var index = this.question_answer.indexOf(found);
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

  countyChange(countyId) {

    this.county_id = countyId;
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
      // this.signupInfo.age = this.signupForm.value.age;

      this.signupInfo.countyId = this.county_id;
      if (this.is_others_check) {
        const found = this.question_answer.find(ele => ele.answerText == Constants.Other);
        const index = this.question_answer.indexOf(found)
        this.question_answer[index].remarks = this.othersReason

      }

      this.signupInfo.questionAndAnswer = this.question_answer

      this.userService.SignupUser(this.signupInfo).subscribe((data: any) => {
        if (data == this.orgspecificpipe.transform("Success")) {
          this.notifier.notify('success', this.orgspecificpipe.transform("YourInformationHasBeenSaved"));

          this.router.navigate(['/signin']);

        }
        else if (data == this.orgspecificpipe.transform("Exists")) {
          this.notifier.notify('error', this.orgspecificpipe.transform("EmailAlreadyExists"));

        }
      });


    }
  }
}
