import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { ExportService } from 'src/app/export.service';
import { AddCovidTrackingDetailsComponent } from '../add-covid-tracking-details/add-covid-tracking-details.component';
import { CovidTrackingService } from '../covid-tracking.service';

@Component({
  selector: 'app-covid-tracking-details-list',
  templateUrl: './covid-tracking-details-list.component.html',
  styleUrls: ['./covid-tracking-details-list.component.css']
})
export class CovidTrackingDetailsListComponent implements OnInit {
  searchText: any;
  usercovidDetails: any[] = [];
  modalOption: NgbModalOptions = {};
  deleteConfirm = false;
  itemTobeDeleted: any;
  editPatientId: number = 0;
  delete_content_name: string;
  clientName: string = this.orgSpecificPipe.transform("Patient");
  public currentpage: any;

  constructor(private modalService: NgbModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private covidTrackingServices: CovidTrackingService,
    private exportService: ExportService,
    private notifier: NotifierService,
    private titleService: Title) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.orgSpecificPipe.transform("CovidTrackingMenu") + " | "+this.orgSpecificPipe.transform("PageTitle"));
    this.getCovidDetails();
  }

  getCovidDetails() {
    this.covidTrackingServices.getPatientCovidTrackingList().subscribe((data: any) => {
      this.usercovidDetails = data;
      data.forEach(element => {
        if (element.displayName.length > 35) {
          element.displayName = element.displayName.substring(0, 35) + "...";
        }
      });
    });
  }

  open(id?) {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    const modalRef = this.modalService.open(AddCovidTrackingDetailsComponent, this.modalOption);
    modalRef.componentInstance.id = id;
    if (id > 0) {
      modalRef.componentInstance.editclientId = this.editPatientId;
    }
    modalRef.result.then((result) => {
      this.getCovidDetails();
    }).catch((error) => {
      this.getCovidDetails();
    });
  }

  delete() {
    this.covidTrackingServices.deleteCovidTracking(this.itemTobeDeleted.covidTrackingId).subscribe(
      (data: any) => {
        this.getCovidDetails();
        this.notifier.notify('success', this.orgSpecificPipe.transform("CovidTrackingDetailsDeleted"));
        this.deleteConfirm = false;
      });
  }

  confirmDelete(deleteData) {
    this.delete_content_name = "(" + deleteData.displayName + ") ?";
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  editCovidTracking(obj) {
    this.deleteConfirm = false;
    this.editPatientId = obj.patientId;
    this.open(obj.covidTrackingId);
  }

  exportXL(): void {
    let obj: any = {};
    var newlist: any[] = [];
    if (this.usercovidDetails) {
      for (let i = 0; i < this.usercovidDetails.length; i++) {
        obj = {
          [this.clientName]: this.usercovidDetails[i].displayName,
          'Already Have COVID?': this.usercovidDetails[i].alreadyHaveCovid,
          'Vaccine': this.usercovidDetails[i].nameOfVacine,
          '1st Shot Date': this.usercovidDetails[i].firstShotCompletedDate ? this.usercovidDetails[i].firstShotCompletedDate : "",
          '2nd Shot Due Date': this.usercovidDetails[i].secondShotDate ? this.usercovidDetails[i].secondShotDate : "",
          '2nd Shot Actual Date': this.usercovidDetails[i].secondShotCompletedDate ? this.usercovidDetails[i].secondShotCompletedDate : ""
        }
        newlist.push(obj);
      }
      this.exportService.exportAsExcelFile(newlist, 'Covid Tracking List');
    }
  }
}
