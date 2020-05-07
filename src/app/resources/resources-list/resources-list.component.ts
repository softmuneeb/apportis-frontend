import { Component, OnInit } from '@angular/core';
import { Routes, RouterModule, Router } from '@angular/router';
import { UserService } from 'src/app/user/user.service';
import { Constants } from 'src/app/app.constants';
import { NgbModal, ModalDismissReasons, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AddResourcesComponent } from '../add-resources/add-resources.component';
import { ResourcesService } from '../resources.service';
import { NotifierService } from 'angular-notifier';


@Component({
  selector: 'app-resources-list',
  templateUrl: './resources-list.component.html',
  styleUrls: ['./resources-list.component.css']
})
export class ResourcesListComponent implements OnInit {
  closeResult = '';

  role: string;
  is_Org_or_Cli_admin: boolean = false;
  resourceList: any = [];
    //Check and item for delete
    deleteConfirm: boolean = false;
    itemTobeDeleted: any;
    searchText:any;
    
  constructor(private router: Router,
    private userService: UserService,
    private resourceService: ResourcesService,
    private modalService: NgbModal,
    private notifier: NotifierService ) { }

  ngOnInit() {
    this.userinfo();
    this.getResourceList();

  }


  userinfo() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.role = info.roles[0];
        if (this.role == Constants.Orgadmin || this.role==Constants.Cliadmin) {
          this.is_Org_or_Cli_admin = true;
        }
      }
    );
  }

  open() {
    const modalRef = this.modalService.open(AddResourcesComponent);
    modalRef.result.then((result) => {
      debugger;
      console.log(result);
    }).catch((error) => {
      console.log(error);
    });
  }

  getResourceList() {
    this.resourceService.getResourceList().subscribe((list: any) => {
      console.log("resource", list);

      if (list) {
        this.resourceList = list;
        console.log("resource", list);
      }
    });
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.resourceList.filter = filterValue.trim().toLowerCase();
  }
  delete() {
    this.resourceService.deleteresources(this.itemTobeDeleted.resourceId,this.itemTobeDeleted.docUrl).subscribe(
        (data: any) => {
            this.getResourceList();
            this.notifier.notify('success', 'Resource information has been deleted')
            this.deleteConfirm = false;
        }
    );
}

confirmDelete(deleteData) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
}

cancelDelete() {
    this.deleteConfirm = false;
}

downloadFile(fileUrl){

  // var _window = window.open(fileUrl, '_blank');
  //       _window.document.close();
  //       _window.document.execCommand('SaveAs', true, fileUrl)
  //       _window.close();

  window.open(fileUrl, "_blank");
  // window.location.href = fileUrl;


}
}
