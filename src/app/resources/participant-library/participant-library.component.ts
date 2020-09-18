import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from 'src/app/user/user.service';
import { ParticipantLibraryAddDocsComponent } from '../participant-library-add-docs/participant-library-add-docs.component';
import { ResourcesService } from '../resources.service';

@Component({
  selector: 'app-participant-library',
  templateUrl: './participant-library.component.html',
  styleUrls: ['./participant-library.component.css']
})
export class ParticipantLibraryComponent implements OnInit {

  constructor(private router: Router,
    private userService: UserService,
    private resourceService: ResourcesService,
    private modalService: NgbModal,
    private appointmentService: AppointmentService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService) { }

    resourceList:any[]=[];
    deleteConfirm: boolean = false;
    itemTobeDeleted: any;
  ngOnInit() {
this.getLibraryDocsList();
  }

  getLibraryDocsList() {
    this.resourceService.getLibraryDocsList().subscribe((list: any) => {
      if (list) {
        console.log("list",list)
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

    this.open(id);
  }

  open(id?) {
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

}




