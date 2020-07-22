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

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
})
export class SignupComponent implements OnInit {
  age: number;
  case_question_block: any;
  signup_form_block: any;
  constructor(private http: HttpClient
    , private fb: FormBuilder
    , private userService: UserService
    , private router: Router
    , private notifier: NotifierService
    , private orgservice: OrgService
    , private patientService: PatientService,
    private elementRef: ElementRef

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

  ngOnInit() {
    this.case_question_block = this.elementRef.nativeElement.querySelector('.case-question-div');
    this.signup_form_block = this.elementRef.nativeElement.querySelector('.signup-form-div');


    //Display Logo
    var cname = { "cname": this.url }
    this.orgservice.checkorgansiationtype(cname).subscribe((res: any) => {
      console.log("res", res);
      this.orgUrl = res.orgLogoUrl ? res.orgLogoUrl : '../../assets/apportis-new-logo.png';
    });

    //Formbuilder Init Form
    this.signupForm = this.fb.group({
      'firstName': new FormControl(this.signupInfo.firstName, [Validators.required]),
      'lastName': new FormControl(this.signupInfo.lastname, [Validators.required]),
      'phoneNumber': new FormControl(this.signupInfo.phoneNumber,),
      'email': new FormControl(this.signupInfo.email, [Validators.required, Validators.email]),
      'age': new FormControl(this.signupInfo.age,),
      'dob': new FormControl(this.signupInfo.dob, [Validators.required])

    })
  }
  get f() { return this.signupForm.controls; }


  //find Age
  onValueChange(event) {
    this.age = 0;
    if (event) {
      const today = new Date();
      const birthDate = new Date(event);
      this.age = today.getFullYear() - birthDate.getFullYear();
      const Month = today.getMonth() - birthDate.getMonth();
      if (Month < 0 || (Month === 0 && today.getDate() < birthDate.getDate())) {
        this.age--;
      }
    }
    this.signupForm.patchValue({
      'age': this.age
    });
  }


  Next() {
    this.submitted = true;
    if (this.signupForm.valid) {
      this.signupInfo.firstName = this.signupForm.value.firstName;
      this.signupInfo.lastname = this.signupForm.value.lastname;
      this.signupInfo.email = this.signupForm.value.email;
      this.signupInfo.phoneNumber = this.signupForm.value.phoneNumber;
      this.signupInfo.dob = this.signupForm.value.dob;
      this.signupInfo.age = this.signupForm.value.age;

    }
    var email = { "Email": this.signupInfo.email }

    this.patientService.emailCheck(email).subscribe((data: any) => {
      if (data == "success") {
        this.case_question_block.style.display = 'block';
        this.signup_form_block.style.display = 'none';
      }
      else if (data == "exists") {
        this.notifier.notify('error', 'Email address already exists, please use a different email.');

      }



    });



  }


  public getIpAddress() {
    this.http.get<{ ip: string }>(environment.ipaddress)
      .subscribe(data => {
        this.ipAddress = data.ip;
        this.userService.setIpaddress(this.ipAddress);
      })



  }




  prev() {
    this.case_question_block.style.display = 'none';
    this.signup_form_block.style.display = 'block';

  }
  onSubmit(){
    this.router.navigate(['/signin']);
  }
}
