import { Component, OnInit, ElementRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';
import { PatientService } from 'src/app/patient/patient.service';
import { OrgService } from 'src/app/organization/org.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-signup-case-question-answer',
  templateUrl: './signup-case-question-answer.component.html',
  styleUrls: ['./signup-case-question-answer.component.css']
})
export class SignupCaseQuestionAnswerComponent implements OnInit {

  url: any;
  ipAddress: any;
  orgUrl: string = null;
  currentTab:number;
  constructor(private http: HttpClient
    , private userService: UserService
    , private router: Router
    , private orgservice: OrgService
    , private patientService: PatientService,
    private elementRef:ElementRef

  ) {

    this.getIpAddress();
    this.url = window.location.hostname;
  }

  ngOnInit() {
    var cname = { "cname": this.url }
    this.orgservice.checkorgansiationtype(cname).subscribe((res: any) => {
      console.log("res", res);
      this.orgUrl = res.orgLogoUrl ? res.orgLogoUrl : '../../assets/apportis-new-logo.png';
    });

     this.currentTab = 0; // Current tab is set to be the first tab (0)
    // this.showTab(this.currentTab); // Display the current tab
  }
  public getIpAddress() {
    this.http.get<{ ip: string }>(environment.ipaddress)
      .subscribe(data => {
        this.ipAddress = data.ip;
        this.userService.setIpaddress(this.ipAddress);
      })



  }

  onSubmit(){
    
  }
  
  // public showTab(n) {
  //   // This function will display the specified tab of the form ...
  //   // var x = document.getElementsByClassName("tab");
  //   // x[n].style.display = 'block';
  //  var x = this.elementRef.nativeElement.querySelector('.tab');
  //   x[n].style.display = 'block';

  //   // this.elementRef.nativeElement.querySelector('.my-div');
  //   // ... and fix the Previous/Next buttons:
  //   if (n == 0) {
  //     // document.getElementById("prevBtn").style.display = "none";
  //     this.elementRef.nativeElement.querySelector('.prevBtn').style.display = "none";
  //   } else {
  //     // document.getElementById("prevBtn").style.display = "inline";
  //     this.elementRef.nativeElement.querySelector('.prevBtn').style.display = "inline";

  //   }
  //   if (n == (x.length - 1)) {
  //     // document.getElementById("nextBtn").innerHTML = "Submit";
  //     this.elementRef.nativeElement.querySelector('.prevBtn').style.display = "inline";

  //   } else {
  //     // document.getElementById("nextBtn").innerHTML = "Next";
  //     this.elementRef.nativeElement.querySelector('.prevBtn').style.display = "inline";

  //   }
  //   // ... and run a function that displays the correct step indicator:
  //   this.fixStepIndicator(n)
  // }
  
  // public  nextPrev(n) {
  //   // This function will figure out which tab to display
  //   var x = document.getElementsByClassName("tab");
  //   // Exit the function if any field in the current tab is invalid:
  //   if (n == 1 && !this.validateForm()) return false;
  //   // Hide the current tab:
  //   x[this.currentTab].style.display = "none";
  //   // Increase or decrease the current tab by 1:
  //   this.currentTab = this.currentTab + n;
  //   // if you have reached the end of the form... :
  //   if (this.currentTab >= x.length) {
  //     //...the form gets submitted:
  //     document.getElementById("regForm").submit();
  //     return false;
  //   }
  //   // Otherwise, display the correct tab:
  //   this.showTab(this.currentTab);
  // }
  
  // public  validateForm() {
  //   // This function deals with validation of the form fields
  //   var x, y, i, valid = true;
  //   x = document.getElementsByClassName("tab");
  //   y = x[this.currentTab].getElementsByTagName("input");
  //   // A loop that checks every input field in the current tab:
  //   for (i = 0; i < y.length; i++) {
  //     // If a field is empty...
  //     if (y[i].value == "") {
  //       // add an "invalid" class to the field:
  //       y[i].className += " invalid";
  //       // and set the current valid status to false:
  //       valid = false;
  //     }
  //   }
  //   // If the valid status is true, mark the step as finished and valid:
  //   if (valid) {
  //     document.getElementsByClassName("step")[this.currentTab].className += " finish";
  //   }
  //   return valid; // return the valid status
  // }
  
  // public  fixStepIndicator(n) {
  //   // This function removes the "active" class of all steps...
  //   var i, x = document.getElementsByClassName("step");
  //   for (i = 0; i < x.length; i++) {
  //     x[i].className = x[i].className.replace(" active", "");
  //   }
  //   //... and adds the "active" class to the current step:
  //   x[n].className += " active";
  // }
  



  
}
