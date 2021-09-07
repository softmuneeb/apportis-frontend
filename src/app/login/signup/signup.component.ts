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
import { Title } from '@angular/platform-browser';
import { TelPipe } from 'src/app/common/pipes/tel.pipe';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
})
export class SignupComponent implements OnInit {
  age: number;
  case_question_block: any;
  signup_form_block: any;
  is_others_check = false;
  answeroptionid: any;
  question_answer = [];
  othersReason: any;
  no_of_questio: any;
  all_answered: boolean;
  county_id = 0;
  countryPhCodeList: any[] = [];
  userNameBtnLabel: string = this.orgspecificpipe.transform('VerifyAvailability');
  btnColorFlag: string = Constants.VerifyUserName;

  constructor(private http: HttpClient
    , private fb: FormBuilder
    , private userService: UserService
    , private router: Router
    , private notifier: NotifierService
    , private orgservice: OrgService
    , private patientService: PatientService
    , private elementRef: ElementRef
    , private orgspecificpipe: TranslateOrgSpecificPipe
    , private titleService: Title,
    private tel :TelPipe

  ) {
    this.getIpAddress();
    this.url = window.location.hostname;
  }
  maxLen = 12;
  phonePattern = '[0-9]{3}-[0-9]{3}-[0-9]{4}';
  IsAfricaPhonecode = false;
  africaphoneCode: any;
  url: any;
  ipAddress: any;
  signupForm: FormGroup;
  signupInfo: SignUpInfo = new SignUpInfo();
  submitted = false;
  orgUrl: string = null;
  orgName: string = null;
  questionIds: any[] = [];
  eligibilityQuestionAnswer: any = [];
  Countylist: any;
  orgid: number;

  ngOnInit() {
    const cname = { 'cname': this.url };
    this.orgservice.checkorgansiationtype(cname).subscribe((res: any) => {
      if (!res.isCasemanagement) {
        this.router.navigate(['/not-found']);
        return false;
      }
      // set title
      this.titleService.setTitle(this.orgspecificpipe.transform('Signup') + ' | ' + this.orgspecificpipe.transform('PageTitle'));
      this.case_question_block = this.elementRef.nativeElement.querySelector('.case-question-div');
      this.signup_form_block = this.elementRef.nativeElement.querySelector('.signup-form-div');
      this.getCountryCodeList();
      // Display Logo
      this.orgUrl = res.orgLogoUrl ? res.orgLogoUrl : '../../assets/apportis-new-logo.png';
      this.orgid = res.clinicalOrgId;
      this.GetDefaultQuestionAnswer(this.orgid);
      this.getCountyDetails(this.orgid);
    });
    // Formbuilder Init Form
    this.signupForm = this.fb.group({
      'firstName': new FormControl(this.signupInfo.firstName, [Validators.required]),
      'lastName': new FormControl(this.signupInfo.lastName, [Validators.required]),
      'userName': new FormControl(this.signupInfo.lastName, [Validators.required]),
      'countryCodeId': new FormControl(this.signupInfo.countryCodeId),
      'phoneNumber': new FormControl(this.signupInfo.phoneNumber),
      'email': new FormControl(this.signupInfo.email, [Validators.email]),
      'dob': new FormControl(this.signupInfo.dob, [Validators.required]),
    });

  }

  get f() { return this.signupForm.controls; }

  GetDefaultQuestionAnswer(orgid) {
    this.userService.GetDefaultQuestionAnswer(orgid).subscribe((data: any) => {
      this.eligibilityQuestionAnswer = data;
      this.no_of_questio = this.eligibilityQuestionAnswer.length;
      this.eligibilityQuestionAnswer.forEach(element => {
        this.questionIds.push(element.issueQuestionId);
      });
    });
  }

  getCountyDetails(orgid) {
    this.userService.getcountyDetails(orgid).subscribe((data: any) => {
      this.Countylist = data;
    });
  }
  // find Age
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

  public getIpAddress() {
    this.userService.setIpaddress().then(ip => {
      this.ipAddress = ip;
    });
  }

  onChange(event) {
    const qid = event.event.issueQuestionId;
    const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
    if (found) {
      if (event.type == Constants.Radio) {
        this.question_answer.splice(this.question_answer.indexOf(found), 1);
        this.question_answer.push(event.event);
      } else if (event.type == Constants.Check) {
        if (event.event.isChecked) {
          this.question_answer.push(event.event);
          if (event.event.answerText == Constants.Other) {
            this.othersReason = '';
          }
        } else {
          if (event.event.answerText == Constants.Other) {
            this.is_others_check = false;
          }
          const delFound = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerChoiceId == event.event.answerChoiceId);
          const index = this.question_answer.indexOf(delFound);
          this.question_answer.splice(index, 1);
        }
      }
    } else {
      this.question_answer.push(event.event);
    }
    const other_found = this.question_answer.find(ele => ele.answerText == Constants.Other);
    if (other_found) {
      this.is_others_check = true;
    } else {
      this.is_others_check = false;
    }
    this.checkAllQuestionAnswered(this.question_answer.length);
  }

  countyChange(countyId) {
    this.county_id = countyId;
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

  onSubmit() {
    this.submitted = true;
    if (this.signupForm.valid) {
      this.signupInfo.orgId = this.orgid;
      this.signupInfo.firstName = this.signupForm.value.firstName;
      this.signupInfo.lastName = this.signupForm.value.lastName;
      this.signupInfo.userName = this.signupForm.value.userName;
      this.signupInfo.email = this.signupForm.value.email;
      this.signupInfo.countryCodeId = this.signupForm.value.countryCodeId;
      this.signupInfo.phoneNumber = this.signupForm.value.phoneNumber;
      this.signupInfo.dob = this.signupForm.value.dob;
      this.signupInfo.countyId = this.county_id;
      if (this.is_others_check) {
        const found = this.question_answer.find(ele => ele.answerText == Constants.Other);
        const index = this.question_answer.indexOf(found);
        this.question_answer[index].remarks = this.othersReason;
      }
      this.signupInfo.questionAndAnswer = this.question_answer;
      if (this.signupInfo.userName.trim().length > 0) {
        this.userService.SignupUser(this.signupInfo).subscribe((data: any) => {
          if (data == this.orgspecificpipe.transform('Success')) {
            this.notifier.notify('success', this.orgspecificpipe.transform('YourInformationHasBeenSaved'));
            this.router.navigate(['/signin']);
          } else if (data == this.orgspecificpipe.transform('Exists')) {
            this.notifier.notify('error', this.orgspecificpipe.transform('UsernameAlreadyExists'));
          }
        });
      }
    }
  }

  getCountryCodeList() {
    this.userService.getCountryCodeList().subscribe((data: any) => {
      if (data.length) {
        const found = data.find(ele => ele.value == Constants.SouthAfricaPhoneCode);
        this.africaphoneCode = found.codeId;
        this.countryPhCodeList = data;
        this.signupForm.patchValue({
          countryCodeId: data[0].codeId
        });
      }
    });
  }

  onVerifyUsername() {
    if (this.signupForm.value.userName && this.signupForm.value.userName.trim() != '') {
      this.userService.verifyUserName(this.signupForm.value.userName, this.orgid).subscribe((data: any) => {
        if (data == true) {
          this.userNameBtnLabel = this.orgspecificpipe.transform('InvalidUsername');
          this.btnColorFlag = Constants.InvalidUserName;
        } else {
          this.userNameBtnLabel = this.orgspecificpipe.transform('ValidUserName');
          this.btnColorFlag = Constants.ValidUserName;
        }
      });
    }
  }

  onSuggestUsername() {
    if (this.signupForm.value.firstName && this.signupForm.value.firstName.trim() != ''
      && this.signupForm.value.lastName && this.signupForm.value.lastName.trim() != '') {
      this.userService.getSuggestedUsername(this.signupForm.value.firstName,
        this.signupForm.value.lastName, this.orgid).subscribe((data: any) => {
          this.signupForm.patchValue({
            userName: data.username
          });
        });
    }
  }

  onUsernameChange(value) {
    this.btnColorFlag = Constants.VerifyUserName;
    this.userNameBtnLabel = this.orgspecificpipe.transform('VerifyAvailability');
    this.signupForm.patchValue({
      userName: value.replace(/\s/g, '')
    });
  }
  phoneFormatChange(event: any) {
    const a = this.tel.transform(event, this.IsAfricaPhonecode);
    return a;
  }
  codeChange(event) {
    this.signupForm.patchValue({
      phoneNumber :''
    });
    if (this.africaphoneCode == event) {
      this.IsAfricaPhonecode = true
      this.maxLen = 9;
      this.phonePattern = '[0-9]{9}';
    }
    else {
      this.IsAfricaPhonecode = false;
      this.maxLen = 12;
      this.phonePattern ='[0-9]{3}-[0-9]{3}-[0-9]{4}';

    }

  }
}
