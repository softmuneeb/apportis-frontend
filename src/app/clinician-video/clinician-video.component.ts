import { Component, OnInit } from '@angular/core';
import { UserInfo } from '../user/UserInfo';
import { UserService } from '../user/user.service';
import { OrgService } from '../organization/org.service';
import { ThemeService } from '../theme/theme.service';
import { FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from 'src/app/patient/patient.service';
import { DataParam } from './dataparam';


@Component({
  selector: 'app-clinician-video',
  templateUrl: './clinician-video.component.html',
  styleUrls: ['./clinician-video.component.css'],
  providers: [PatientService]
})
export class ClinicianVideoComponent implements OnInit {

  userInfo: UserInfo = new UserInfo();
  username: string;
  role: string;
  profileImageUrl: any;
  orgLogoImageUrl: string;
  anonymous: string = "anonymous";
  iscollaspe: boolean = true;
  mode = new FormControl('over');
  dtparam:DataParam={County:"Ernakulam",Zip:"682030"};

  constructor(private userService: UserService, private orgService: OrgService, 
    private themeService: ThemeService,private patientService: PatientService) { }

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
debugger;
    this.patientService.getUserProfileInfo(this.dtparam).subscribe((info:any) => {
     console.log("contact",info)
    })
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


}
