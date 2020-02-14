import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { UserInfo } from 'src/app/user/UserInfo';
import { UserService } from 'src/app/user/user.service';
import { OrgService } from 'src/app/organization/org.service';
import { ThemeService } from 'src/app/theme/theme.service';
import { PatientService } from 'src/app/patient/patient.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { countUpTimerConfigModel, CountupTimerService, timerTexts } from 'ngx-timer';


@Component({
  selector: 'app-clinician',
  templateUrl: './clinician.component.html',
  styleUrls: ['./clinician.component.css']
})
export class ClinicianComponent implements OnInit {


  userInfo: UserInfo = new UserInfo();
  username: string;
  role: string;
  profileImageUrl: any;
  orgLogoImageUrl: string;
  anonymous: string = "anonymous";
  iscollaspe: boolean = true;
  mode = new FormControl('over');
  county: string = "";
  zipcode: string = "";
  patientId: number;
  sessionId: string;
  patientTitle: string;
  locationdetails: any;
  patientdetails: any;
  testConfig:countUpTimerConfigModel;
  objectLength:any

  constructor(private userService: UserService,
    private orgService: OrgService,
    private themeService: ThemeService,
    private patientService: PatientService,
    private route: ActivatedRoute,
    private router: Router,
    private apportisService: ApportisHubService,
    private countupTimerService: CountupTimerService) { }

    
  ngOnInit() {
    this.userService.getUserInfo().subscribe((info: any) => {
      this.username = info.firstName + ' ' + info.lastName;
      this.role = info.roles[0];
      this.profileImageUrl = info.profileImageUrl;
      this.userService.CurrentUser = info;
    });
    this.getOrganizationLogo();
    this.themeService.orgLogoImageUrl.subscribe(logo => {
      this.orgLogoImageUrl = logo;
    });
    this.route.params.subscribe(params => {
      if (params['sessionId']) {
        this.sessionId = params['sessionId'];
        this.county = params['county'];
        this.zipcode = params['zipcode'];
        this.patientId = params['patientId'];

        if (this.patientId == 0) {
          this.patientTitle = "Anonymous Patient"
        }
        else {
          this.patientService.getPatientInfo(this.patientId).subscribe((patientinfo: any) => {
            this.patientTitle = patientinfo.displayName;
            this.patientdetails = patientinfo;
          });
        }

        this.patientService.getUserContactInfo(this.county, this.zipcode).subscribe((info: any) => {
          this.locationdetails = info;
          
          this.objectLength = Object.keys(this.locationdetails).length == 0
          console.log("tete",this.objectLength)
        })
      }
      else {
        this.router.navigate(['/app/dashboard']);
      }

    });

   this.testConfig = new countUpTimerConfigModel();
   this.testConfig.timerClass  = 'test_Timer_class';
    this.testConfig.timerTexts = new timerTexts();
    this.testConfig.timerTexts.hourText = ":";
    this.testConfig.timerTexts.minuteText = ":";
    this.testConfig.timerTexts.secondsText = " ";
    this.stopTimer();
    this.countupTimerService.startTimer();
  }

  getOrganizationLogo() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        if (data.orgLogoUrl != null && data.orgLogoUrl != undefined && data.orgLogoUrl != '') {
          this.themeService.orgLogoImageUrl.next(data.orgLogoUrl);
          this.orgLogoImageUrl = this.themeService.orgLogoImageUrl.value;
        }
        else {
          //setting this as a default image for now. We will need to replace University_Hospital with a generic placeholder image if the organization doesn't have a logo.
          this.themeService.orgLogoImageUrl.next('../../assets/logo.png')
          this.orgLogoImageUrl = this.themeService.orgLogoImageUrl.value;
        }
      }
    )
  }

  signOut() {
    this.apportisService.closeConenction();
    this.userService.CurrentUser = null;
    sessionStorage.clear();
  }


  stopTimer = () =>{
    this.countupTimerService.stopTimer();
  }

  isexpanded(){
    if(this.iscollaspe==true){
      this.iscollaspe=false;
    }
    else
    {
      this.iscollaspe=true; 
    }
  }

  

}
