import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from 'src/app/user/user.service';
import { MyLibraryService } from '../my-library.service';
import { ParticipantLibraryAddDocsComponent } from '../participant-library-add-docs/participant-library-add-docs.component';
@Component({
  selector: 'app-participant-library',
  templateUrl: './participant-library.component.html',
  styleUrls: ['./participant-library.component.css']
})
export class ParticipantLibraryComponent implements OnInit {

  public currentpage: any;

  constructor(private router: Router,
    private userService: UserService,
    private resourceService: MyLibraryService,
    private modalService: NgbModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService) { }
  delete_content_name: string;
  resourceList: any[] = [];
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;
  ngOnInit() {
    this.getLibraryDocsList();
  }

  getLibraryDocsList() {
    this.resourceService.getLibraryDocsList(0).subscribe((list: any) => {
      if (list) {
        this.resourceList = list;
      }
    });
  }
  //upload resource popup
  addDoc(id?) {
    const modalRef = this.modalService.open(ParticipantLibraryAddDocsComponent);
    modalRef.componentInstance.id = id;
    modalRef.result.then((result) => {
      this.getLibraryDocsList();

    }).catch((error) => {
      this.getLibraryDocsList();
    });
  }

  editDocs(id) {
    this.deleteConfirm = false;

    this.open(id);
  }

  open(id?) {
    this.deleteConfirm = false;

    const modalRef = this.modalService.open(ParticipantLibraryAddDocsComponent);
    modalRef.componentInstance.id = id;
    modalRef.result.then((result) => {
      this.getLibraryDocsList();


    }).catch((error) => {
      this.getLibraryDocsList();

    });
  }
  delete() {
    this.resourceService.deleteLibraryResources(this.itemTobeDeleted.clientDocumentId, this.itemTobeDeleted.docUrl).subscribe(
      (data: any) => {
        this.getLibraryDocsList();


        this.notifier.notify('success', this.orgSpecificPipe.transform("LibraryDocsDeleteed"))
        this.getLibraryDocsList();

      });
    this.deleteConfirm = false;

  }
  confirmDelete(deleteData) {
    this.delete_content_name = "(" + deleteData.documentTitle + ") ?";
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }
  cancelDelete() {
    this.deleteConfirm = false;
  }

}




