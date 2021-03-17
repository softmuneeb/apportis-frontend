import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { ResourcesService } from 'src/app/resources/resources.service';
import { AddCountyEmergencyInfoComponent } from '../add-county-emergency-info/add-county-emergency-info.component';
import { CountyEmergencyInfoService } from '../county-emergency-info.service';

@Component({
  selector: 'app-county-emergency-info-list',
  templateUrl: './county-emergency-info-list.component.html',
  styleUrls: ['./county-emergency-info-list.component.css']
})
export class CountyEmergencyInfoListComponent implements OnInit {

  public currentpage: any;

  constructor(private router: Router, private resourceService: ResourcesService,
    private countyEmergencyService: CountyEmergencyInfoService,
    private modalService: NgbModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService,
    private titleService: Title) { }

  countyId: number = 0;
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;
  countyEmergencydata: any[] = [];
  modalOption: NgbModalOptions = {};
  searchText: any;
  delete_content_name: string;
  
  ngOnInit() {
    //set title
    this.titleService.setTitle(this.orgSpecificPipe.transform("CountyEmergencyInfo") + " | "+this.orgSpecificPipe.transform("PageTitle"));
    this.getCountyEmergencyInfo();
  }

  getCountyEmergencyInfo() {
    this.resourceService.getCountyEmergencyInfo(this.countyId, true).subscribe(
      (data: any) => {
        this.countyEmergencydata = data;
      });
  }

  delete() {
    this.countyEmergencyService.deleteCountyEmergencyInfo(this.itemTobeDeleted.countyEmergencyId).subscribe(
      (data: any) => {
        this.getCountyEmergencyInfo();
        this.notifier.notify('success', this.orgSpecificPipe.transform("CountyEmergencyDetailsDeleted"))
        this.deleteConfirm = false;
      });
  }

  confirmDelete(deleteData) {
    this.delete_content_name = "(" + deleteData.countyName + ") ";
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  open(id?) {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    const modalRef = this.modalService.open(AddCountyEmergencyInfoComponent, this.modalOption);
    modalRef.componentInstance.id = id;
    modalRef.result.then((result) => {
      this.getCountyEmergencyInfo();
    }).catch((error) => {
      this.getCountyEmergencyInfo();
    });
  }

  editcountyEmergency(id) {
    this.deleteConfirm = false;
    this.open(id);
  }

}
