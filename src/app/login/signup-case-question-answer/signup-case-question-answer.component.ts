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
  currentTab: number;
  constructor(private http: HttpClient
    , private userService: UserService
    , private router: Router
    , private orgservice: OrgService
    , private patientService: PatientService,
    private elementRef: ElementRef

  ) {

    this.getIpAddress();
    this.url = window.location.hostname;
  }

  ngOnInit() {
    var cname = { "cname": this.url }
    this.orgservice.checkorgansiationtype(cname).subscribe((res: any) => {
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
  onSubmit() {

  }
}
