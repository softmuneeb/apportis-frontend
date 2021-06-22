import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { ResourcesService } from 'src/app/resources/resources.service';
import { UserService } from 'src/app/user/user.service';
import { BulkDataUploadService } from '../bulk-data-upload.service';
import { BulkDataUploadComponent } from '../bulk-data-upload/bulk-data-upload.component';
import { UserImportTemplateFilesPopupComponent } from '../user-import-template-files-popup/user-import-template-files-popup.component';

@Component({
  selector: 'app-bulk-data-upload-list',
  templateUrl: './bulk-data-upload-list.component.html',
  styleUrls: ['./bulk-data-upload-list.component.css']
})
export class BulkDataUploadListComponent implements OnInit {

  public currentpage: any;

  constructor(private modalService: NgbModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private dataUploadServices: BulkDataUploadService,
    private notifier: NotifierService,
    private resourceService: ResourcesService,
    private userService: UserService,
    private titleService: Title,
    private datepipe: DatePipe) { }

  uploadDetails: any[] = [];
  searchText: any;
  modalOption: NgbModalOptions = {};
  deleteConfirm = false;
  itemTobeDeleted: any;
  editPatientId = 0;

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.orgSpecificPipe.transform('ImportUsers') + ' | ' + this.orgSpecificPipe.transform('PageTitle'));
    this.GetuploadDetails();
  }

  open(id?) {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    const modalRef = this.modalService.open(BulkDataUploadComponent, this.modalOption);
    modalRef.componentInstance.id = id;
    if (id > 0) {
      modalRef.componentInstance.editclientId = this.editPatientId;

    }

    modalRef.result.then((result) => {
      this.GetuploadDetails();

    }).catch((error) => {
      this.GetuploadDetails();
    });
  }

  delete() {
    // this.dataUploadServices.deleteCovidTracking(this.itemTobeDeleted.covidTrackingId).subscribe(
    //   (data: any) => {
    //     this.GetuploadDetails();

    //     this.notifier.notify('success', this.orgSpecificPipe.transform('CovidTrackingDetailsDeleted'));
    //     this.deleteConfirm = false;
    //   });
  }
  confirmDelete(deleteData) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }
  cancelDelete() {
    this.deleteConfirm = false;
  }
  editUploadDetails(obj) {
    this.deleteConfirm = false;
    this.editPatientId = obj.patientId;
    this.open(obj.covidTrackingId);

  }

  GetuploadDetails() {
    this.dataUploadServices.getUplaodDetails().subscribe(
      (data: any) => {
        data.forEach(obj => {
          const tempDate = new Date(new Date(obj.uploadedDate).toLocaleString('en-US') + ' UTC');
          obj.uploadedDate = this.datepipe.transform(tempDate, 'MM/dd/yyyy hh:mm a');


        });
        this.uploadDetails = data;
      });
  }
  downloadFile(fileUrl) {
    this.resourceService.getUrl(fileUrl, Constants.ErrorFile).subscribe(data => {
      window.open(data['fileUrl'], '_blank');
    });
  }
  RefreshCurrentRow(event) {
    this.userService.isSpinnerHide.next(true);

    this.dataUploadServices.RefreshCurrentRow(event.processRequestId).subscribe(
      (data: any) => {
        this.userService.isSpinnerHide.next(false);
        const tempDate = new Date(new Date(data.uploadedDate).toLocaleString('en-US') + ' UTC');
        data.uploadedDate = this.datepipe.transform(tempDate, 'MM/dd/yyyy hh:mm a');

        const array_index = this.uploadDetails.findIndex(d => d.processRequestId === data.processRequestId);
        this.uploadDetails[array_index] = data;

      });


  }
  openSampleTemplatePopup() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.windowClass = 'invitestyle';
    this.modalOption.size = 'sm';
    const modalRef = this.modalService.open(UserImportTemplateFilesPopupComponent, this.modalOption);
    modalRef.result.then((result) => {

    }).catch((error) => {
    });
  }

}
