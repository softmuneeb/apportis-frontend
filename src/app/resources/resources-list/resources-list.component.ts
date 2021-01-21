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
import { ResourceSearchfilterPipe } from 'src/app/common/pipes/resource-searchfilter.pipe';
declare var $: any;

@Component({
  selector: 'app-resources-list',
  templateUrl: './resources-list.component.html',
  styleUrls: ['./resources-list.component.css']
})
export class ResourcesListComponent implements OnInit {

  resourceList: any[] = [];
  caseManagement: boolean = false;
  //check for app user details
  role: string;
  is_Org_or_Cli_admin: boolean = true;
  delete_content_name:string;
  //Check and item for delete
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;
  public county: number = 0;
  foodandshelterList: any[] = [];
  groupfoodandshelterList: any[] = [];
  countyEmergencyInfo: any[] = [];
  agencyType: any[] = [];
  public selectedagent: number;
  searchText: any;
  searchLinkText: any;
  caseCountyList: any[] = [];
  selectedCounty: any;
  isvisible: boolean = false;
  ishidden: boolean = false;
  externalLinkList: any[] = [];
  isSystemAdmin: boolean = true;
  public currentpage: any = 1;
  public doc_currentPage: any = 1;
  public caselink_page: any = 1;
  public link_currentpage: any = 1;
  public food_currentPage: any;
  public ascNumberSort = true;
  searchedDocItems: any[]=[];
  searchedLinkItems: any[]=[];

  constructor(private router: Router,
    private userService: UserService,
    private resourceService: ResourcesService,
    private modalService: NgbModal,
    private appointmentService: AppointmentService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService,
    private searchPipe: ResourceSearchfilterPipe) { }

  ngOnInit() {

    this.checkCaseManagementOrgansation();

    this.userinfo();
    this.getResourceList();
    this.ExternalLinkList();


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
        else {
          this.is_Org_or_Cli_admin = false;
        }
        this.isSystemAdmin = this.role == Constants.sysadmin ? true : false;
      });
  }

  //upload resource popup
  open(id?) {
    const modalRef = this.modalService.open(AddResourcesComponent);
    modalRef.componentInstance.id = id;
    modalRef.result.then((result) => {
      this.getResourceList();
      this.ExternalLinkList();

    }).catch((error) => {
      this.getResourceList();
      this.ExternalLinkList();
    });
  }

  //get all list of resource to uploaded
  getResourceList() {
    this.resourceService.getResourceList().subscribe((list: any) => {
      if (list) {
        this.resourceList = list;
        this.searchedDocItems = list;
      }
    });
  }

  ExternalLinkList() {
    this.resourceService.ExternalLinkList().subscribe((list: any) => {
      if (list) {
        this.externalLinkList = list;
        this.searchedLinkItems = list;
      }
    });
  }


  onChangeCounty(event) {
    if (event.itemData != undefined) {
      this.county = event.itemData.coutyId;
      this.selectedCounty = event.itemData.name;
      if (this.agencyType.length > 0) {
        this.selectedagent = this.agencyType[0].agencyTypeId;
      }
      this.getfoodandsheelterDetails(this.county, 0);
      this.getCountyEmergencyInfo(this.county);
    }
  }

  onChangeAgency(event) {
    if (event.itemData != undefined) {
      this.selectedagent = event.itemData.agencyTypeId;
      this.getfoodandsheelterDetails(this.county, this.selectedagent);
    }



  }

  //get food and shelterdetails
  getfoodandsheelterDetails(cid, agencytype_id) {
    this.resourceService.getFoodandShelterDetails(cid, agencytype_id).subscribe(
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
        if (this.caseCountyList.length > 0) {
          this.county = data[0].coutyId;
          this.selectedCounty = data[0].name;

        }
        this.getfoodandsheelterDetails(this.county, 0);
        this.getCountyEmergencyInfo(this.county);
      }
    )
  }
  getagencyTypeList() {
    this.resourceService.getagencyTypelist().subscribe(
      (data: any) => {
        // this.agencyType = data;
        this.agencyType.push({ agencyTypeId: -1, agencyTypeName: "All" })
        data.forEach(g =>
          this.agencyType.push({
            agencyTypeId: g.agencyTypeId,
            agencyTypeName: g.agencyTypeName
          }
          ));
        if (this.agencyType.length > 0)
          this.selectedagent = this.agencyType[0].agencyTypeId;
      }
    )

  }

  //To delete resource from list
  delete() {
    this.resourceService.deleteresources(this.itemTobeDeleted.resourceId, this.itemTobeDeleted.docUrl).subscribe(
      (data: any) => {
        this.getResourceList();
        this.ExternalLinkList();
        if (data) {
          this.notifier.notify('error', this.orgSpecificPipe.transform("ResourceCannotdelete"));
        }
        else {
          this.notifier.notify('success', this.orgSpecificPipe.transform("ResourcedeletedSuccessmessage"));
        }

        this.deleteConfirm = false;
      });
  }
  confirmDelete(deleteData) {
    this.delete_content_name="("+deleteData.documentTitle+") ?";
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }
  cancelDelete() {
    this.deleteConfirm = false;
  }

  // To download uploaded file from cloud, Access clinic admin ,org admin, clinician and patient  
  downloadFile(fileUrl) {
    // this.resourceService.getUrl(fileUrl).subscribe(data => {
    //   window.open(data["fileUrl"], "_blank");
    // });
    // this.router.navigate
  }

  editResource(id) {
    this.deleteConfirm = false;

    this.open(id);
  }

  editDocumentResource(id, isResourceFromSystem) {
    this.deleteConfirm = false;
    const modalRef = this.modalService.open(AddResourcesComponent);
    modalRef.componentInstance.id = id;
    modalRef.componentInstance.isResourceFromSystem = isResourceFromSystem;
    modalRef.result.then((result) => {
      this.getResourceList();
      this.ExternalLinkList();

    }).catch((error) => {
      this.getResourceList();
      this.ExternalLinkList();
    });
  }

  onSearchChange(searchValue: string): void {
    var list = this.foodandshelterList.filter(i => i.agencyType === searchValue)
  }
  view_document(element) {
    if (element) {
      var orgName=this.userService.CurrentUser?this.userService.CurrentUser.orgName:"";
      //this.userService.gaEventEmitter("view_resource_click","resource","view","click",element.category,orgName);
    }
  }


  sort(data) {
    this.ascNumberSort = !this.ascNumberSort;
    if (this.ascNumberSort) {
      if(data == 'doc'){
        this.searchedDocItems.sort((a, b) => a.category.localeCompare(b.category));
      }
      else{
        this.searchedLinkItems.sort((a, b) => a.category.localeCompare(b.category));
      }      
    }
    else {
      if(data == 'doc'){
      this.searchedDocItems.sort((a, b) => b.category.localeCompare(a.category));
      }
      else{
        this.searchedLinkItems.sort((a, b) => b.category.localeCompare(a.category));
      }
    }
  }

  onChange(value) {
    this.searchedDocItems = this.searchPipe.transform(this.resourceList, value);

  }
  onLinkChange(value){
    this.searchedLinkItems = this.searchPipe.transform(this.externalLinkList, value);
  }

}
