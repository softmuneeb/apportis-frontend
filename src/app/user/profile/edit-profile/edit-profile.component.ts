import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../user.service';
import { UserInfo } from '../../UserInfo';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.css']
})
export class EditProfileComponent implements OnInit {

  userInfo: UserInfo = new UserInfo();
  userId: any;
  countylist: any;
  eligibilityQuestionAnswer: any = [];
  
  constructor(private userService: UserService
    , private route: ActivatedRoute) { }

  ngOnInit() {
    this.getCountyDetails();
    this.route.params.subscribe(param => {
      if (param['id']) {
        this.userId = param['id'];
      this.getParicipantDetails();
      }
    });
 
    
  }

  

  getParicipantDetails() {
    this.userService.getParicipantDetails(this.userId).subscribe((result: any) => {
      if (result) {
        console.log(result,'result')
        this.userInfo.firstName = result.firstName;
        this.userInfo.lastName = result.lastName;
        this.userInfo.email = result.email;
        this.userInfo.phone = result.phoneNumber;
        this.userInfo.dob = result.dob;
      }
    })
  }

  getCountyDetails() {
    this.userService.getcountyList().subscribe((data: any) => {
      this.countylist = data;
      console.log(this.countylist,'countly')
    });
  }

  

}
