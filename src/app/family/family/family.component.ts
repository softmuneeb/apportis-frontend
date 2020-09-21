import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { PatientService } from 'src/app/patient/patient.service';
import { UserService } from 'src/app/user/user.service';
import { UserInfo } from 'src/app/user/UserInfo';
import { FamilyService } from '../family.service';

@Component({
  selector: 'app-family',
  templateUrl: './family.component.html',
  styleUrls: ['./family.component.css']
})
export class FamilyComponent implements OnInit {

  title: string = this.orgSpecificPipe.transform("NewFamily");
  familyInfo: UserInfo = new UserInfo();
  relationList: any = [];
  clientList: any[] = [];
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  public clientRelation: any[] = [{
    id: 1,
    family_clients: '',
    relation: ''
  }];
  public patientName: string = '';
  public clinicId: number = 0;
  details: any[] = [];
  familyUserId: any;

  constructor(private orgSpecificPipe: TranslateOrgSpecificPipe
    , private router: Router
    , private userService: UserService
    , private patientService: PatientService
    , private notifier: NotifierService
    , private familyService: FamilyService
    , private route: ActivatedRoute) { }

  ngOnInit() {
    this.getRelationList();
    this.getClientList();

    this.route.params.subscribe(param => {
      if (param['userid']) {
        this.familyUserId = param['userid'];
        this.getFamilyInfo(param['userid']);

      }
    });
  }


  getRelationList() {
    this.userService.getRelationList().subscribe((list: any) => {
      this.relationList = list;
    });
  }

  getClientList() {
    this.patientService.getPatients(this.patientName, this.clinicId != -1 ? this.clinicId : 0).subscribe((data: any) => {
      this.clientList = data;
    });
  }

  saveFamily() {
    this.clientRelation.forEach(x => {
      for (let i = 0; i < x.family_clients.length; i++) {
        var a = { 'id': x.id, 'client': x.family_clients[i], 'relation': x.relation }
        this.details.push(a);
      }
    });
    this.familyInfo.relationDetail = this.details;
console.log(this.familyInfo,'to save')
    this.familyService.createFamily(this.familyInfo).subscribe(
      (data: any) => {
        if (data == this.orgSpecificPipe.transform("Success")) {
          this.notifier.notify('success', this.orgSpecificPipe.transform("FamilyInformationSavedMessage"))
          this.router.navigate(["/app/family/list"])
        }
        else {
          this.notifier.notify('error', this.orgSpecificPipe.transform("EmailAlreadyExists"));
        }
      });
  }

  addClientRelation(i) {
    this.clientRelation.push({
      id: this.clientRelation.length + 1,
      family_clients: '',
      relation: ''
    });
  }

  removeAddress(i: number) {
    if (this.clientRelation.length > 1) {
      this.clientRelation.splice(i, 1);
    }

  }

  getFamilyInfo(id: number) {
    if (id > 0) {
      this.title = this.orgSpecificPipe.transform("EditFamily");
    }

    this.familyService.getFamilyUserInfo(id).subscribe(
      (data: any) => {
        console.log(data, 'dataaa')
        this.familyInfo.firstName = data.firstName;
        this.familyInfo.lastName = data.lastName;
        this.familyInfo.email = data.email;
        this.familyInfo.apportisUserId = data.apportisUserId;
        this.familyInfo.relationDetail = data.relationDetail;
       // this.clientRelation = [{id: 20, client: [878,879], relation: 17}, {id: 21, client: [879], relation: 17}, {id: 22, client: [877], relation: 43}]
          this.clientRelation = data.relationDetail;
      }
    )
  }
}
