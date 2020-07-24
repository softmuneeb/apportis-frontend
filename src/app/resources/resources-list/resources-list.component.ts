import { Component, OnInit } from '@angular/core';
import { Routes, RouterModule, Router } from '@angular/router';
import { UserService } from 'src/app/user/user.service';
import { Constants } from 'src/app/app.constants';
import { NgbModal, ModalDismissReasons, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AddResourcesComponent } from '../add-resources/add-resources.component';
import { ResourcesService } from '../resources.service';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';


@Component({
  selector: 'app-resources-list',
  templateUrl: './resources-list.component.html',
  styleUrls: ['./resources-list.component.css']
})
export class ResourcesListComponent implements OnInit {

  resourceList: any = [];

  //check for app user details
  role: string;
  is_Org_or_Cli_admin: boolean = false;

  //Check and item for delete
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;

  searchText: any;

  constructor(private router: Router,
    private userService: UserService,
    private resourceService: ResourcesService,
    private modalService: NgbModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService) { }

  ngOnInit() {
    this.userinfo();
    this.getResourceList();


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
        console.log(this.resourceList);
      }
    });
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
}
