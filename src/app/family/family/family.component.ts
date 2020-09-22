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
  isEdit: boolean = false;
  public clientRelation: any[] = [];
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
        this.isEdit = true;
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
    
    this.familyInfo.relationDetail = this.clientRelation;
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

 
  addClientRelation() {
    let names: any=[];
    let nameDisp;
    for (let i = 0; i < this.familyInfo.family_clients.length; i++) {
      let dup =  this.clientRelation.filter(obj => {
        if(obj.client == this.familyInfo.family_clients[i]){
          names.push(obj.userName)
        }
      });
    }
    if(names.length){
      this.notifier.notify('error', this.orgSpecificPipe.transform("DuplicateClientRelationErr")  + ' ' + names.join(', '));
    }
    else{
      let relation = this.relationList.filter(obj => obj.codeId == this.familyInfo.relation);
      for (let i = 0; i < this.familyInfo.family_clients.length; i++) {
        let client = this.clientList.filter(obj => obj.patientId == this.familyInfo.family_clients[i]);
        this.clientRelation.push({
          id: this.clientRelation.length + 1,
          client: client[0].patientId,
          userName: client[0].displayName,
          relationName: relation[0].value,
          relation: relation[0].codeId
        });
      }
      this.familyInfo.relation = null;
      this.familyInfo.family_clients = null;
    }
   
  }


  removeRelation(i: any) {
    if (this.clientRelation.length) {
      this.clientRelation.splice(i, 1);
    }

  }

   getFamilyInfo(id: number) {
    if (id > 0) {
      this.title = this.orgSpecificPipe.transform("EditFamily");
    }

    this.familyService.getFamilyUserInfo(id).subscribe(
      (data: any) => {
        this.familyInfo.firstName = data.firstName;
        this.familyInfo.lastName = data.lastName;
        this.familyInfo.email = data.email;
        this.familyInfo.apportisUserId = data.apportisUserId;
        this.familyInfo.relationDetail = data.relationDetail;
        this.clientRelation = data.relationDetail;
      }
    )
  }
}
