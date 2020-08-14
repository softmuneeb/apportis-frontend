import { Component, OnInit } from '@angular/core';
import { Routes, RouterModule, Router } from '@angular/router';
import { UserService } from 'src/app/user/user.service';
import { Constants } from 'src/app/app.constants';
import { NgbModal, ModalDismissReasons, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AddResourcesComponent } from '../add-resources/add-resources.component';
import { ResourcesService } from '../resources.service';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { AppointmentService } from 'src/app/appointment/appointment.service';


@Component({
  selector: 'app-resources-list',
  templateUrl: './resources-list.component.html',
  styleUrls: ['./resources-list.component.css']
})
export class ResourcesListComponent implements OnInit {

  resourceList: any = [];
  caseManagement: boolean = false;
  //check for app user details
  role: string;
  is_Org_or_Cli_admin: boolean = false;

  //Check and item for delete
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;
  public county: number = 0;
  foodandshelterList: any[] = [];
  groupfoodandshelterList: any[] = [];
  countyEmergencyInfo: any[] = [];
  p: number = 1;
  agencyType: any[]=[];
  public selectedagent: number ;
  searchText: any;
  caseCountyList: any[];
  selectedCounty: any;
  isvisible:boolean=false;
  ishidden:boolean=false;


  constructor(private router: Router,
    private userService: UserService,
    private resourceService: ResourcesService,
    private modalService: NgbModal,
    private appointmentService: AppointmentService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService) { }

  ngOnInit() {

    this.checkCaseManagementOrgansation();

    this.userinfo();
    this.getResourceList();

    // if(!this.is_Org_or_Cli_admin && this.caseManagement){
    //   this.getCaseCountyList();
    //   this.getagencyTypeList();
    // }
    this.getCaseCountyList();
    this.getagencyTypeList();
  
   
    //assigning the first data as default in county dropdown

  }

  checkCaseManagementOrgansation() {
    if (this.userService.CurrentUser) {
      if (this.userService.CurrentUser.isCaseManagement)
        this.caseManagement = true;

    }
    else {
      let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.isCaseManagement)
            this.caseManagement = true;
          userLoaded.unsubscribe();
        }
      })
    }

  }

  //  To get Appuser name
  userinfo() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.role = info.roles[0];
        if (this.role == Constants.Orgadmin || this.role == Constants.Cliadmin) {
          this.is_Org_or_Cli_admin = true;
        }
      });
  }

  //upload resource popup
  open(id?) {
    const modalRef = this.modalService.open(AddResourcesComponent);
    modalRef.componentInstance.id = id;
    modalRef.result.then((result) => {
      this.getResourceList();
    }).catch((error) => {
      this.getResourceList();
    });
  }

  //get all list of resource to uploaded
  getResourceList() {
    this.resourceService.getResourceList().subscribe((list: any) => {
      if (list) {
        this.resourceList = list;
      }
    });
  }
  onChangeCounty(event) {
    if(event.itemData != undefined){
    this.county = event.itemData.coutyId;
    this.selectedCounty = event.itemData.name;
    this.selectedagent=this.agencyType[0].agencyTypeId;
    this.getfoodandsheelterDetails(this.county);
    this.getCountyEmergencyInfo(this.county);
    }
  }

  onChangeAgency(event) {
    if(event.itemData != undefined){
      this.selectedagent = event.itemData.agencyTypeId;
      this.getfoodandsheelterAgencyDetails(this.county,this.selectedagent);
    }
    
    
  
  }

  //get food and shelterdetails
  getfoodandsheelterDetails(cid) {
    this.resourceService.getFoodandShelterDetails(cid).subscribe(
      (data: any) => {
        this.foodandshelterList = data;

        var groups = new Set(this.foodandshelterList.map(item => item.agencyType)),
          results = [];
        groups.forEach(g =>
          results.push({
            name: g,
            values: this.foodandshelterList.filter(i => i.agencyType === g)
          }
          ))
        this.groupfoodandshelterList = results;
      });
  }

  getfoodandsheelterAgencyDetails(cid,agencyid) {
    this.resourceService.getFoodandShelterDetailsAgency(cid,agencyid).subscribe(
      (data: any) => {
        this.foodandshelterList = data;

        var groups = new Set(this.foodandshelterList.map(item => item.agencyType)),
          results = [];
        groups.forEach(g =>
          results.push({
            name: g,
            values: this.foodandshelterList.filter(i => i.agencyType === g)
          }
          ))
        this.groupfoodandshelterList = results;
      });
  }

  //get county-emergency-info
  getCountyEmergencyInfo(cid) {
    this.resourceService.getCountyEmergencyInfo(cid).subscribe(
      (data: any) => {
        this.countyEmergencyInfo = data;
      });
  }

  getCaseCountyList() {
    this.appointmentService.getCaseCountyList().subscribe(
      (data: any) => {
        this.caseCountyList = data;

        this.county = data[0].coutyId;
        this.selectedCounty = data[0].name;
        this.getfoodandsheelterDetails(this.county);
        this.getCountyEmergencyInfo(this.county);
      }
    )
  }
  getagencyTypeList() {
    this.resourceService.getagencyTypelist().subscribe(
      (data: any) => {
       // this.agencyType = data;
       this.agencyType.push({agencyTypeId:-1,agencyTypeName:"All"})
       data.forEach(g =>
        this.agencyType.push({
          agencyTypeId: g.agencyTypeId,
          agencyTypeName: g.agencyTypeName
        }
        ))
        this.selectedagent =  this.agencyType[0].agencyTypeId;
        //console.log("agencyt", this.agencyType)
      }
    )
    
  }

  //To delete resource from list
  delete() {
    this.resourceService.deleteresources(this.itemTobeDeleted.resourceId, this.itemTobeDeleted.docUrl).subscribe(
      (data: any) => {
        this.getResourceList();
        this.notifier.notify('success', this.orgSpecificPipe.transform("ResourcedeletedSuccessmessage"))

        this.deleteConfirm = false;
      });
  }
  confirmDelete(deleteData) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }
  cancelDelete() {
    this.deleteConfirm = false;
  }

  // To download uploaded file from cloud, Access clinic admin ,org admin, clinician and patient  
  downloadFile(fileUrl) {
    this.resourceService.getUrl(fileUrl).subscribe(data => {
      window.open(data["fileUrl"], "_blank");
    });
  }

  editResource(id) {

    this.open(id);
  }

  onSearchChange(searchValue: string): void {  
    var list=this.foodandshelterList.filter(i => i.agencyType === searchValue )
    console.log("filter",this.foodandshelterList)
    console.log(searchValue);
    
  }
  
}
