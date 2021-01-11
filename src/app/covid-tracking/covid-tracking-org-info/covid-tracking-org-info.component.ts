import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { OrgAppointmentService } from 'src/app/org-appointment/org-appointment.service';
import { OrgService } from 'src/app/organization/org.service';
import { AddCovidTrackingOrgInfoComponent } from '../add-covid-tracking-org-info/add-covid-tracking-org-info.component';

@Component({
  selector: 'app-covid-tracking-org-info',
  templateUrl: './covid-tracking-org-info.component.html',
  styleUrls: ['./covid-tracking-org-info.component.css']
})
export class CovidTrackingOrgInfoComponent implements OnInit {

  public currentpage: any;

  constructor(private orgService: OrgService,
    private translateOrgSpecific: TranslateOrgSpecificPipe,
    private modalService: NgbModal) { }

  orgList: any[] = [];
  modalOption: NgbModalOptions = {};
  searchText:any;
  ngOnInit() {
    this.getOrganizationList();
  }


  getOrganizationList() {
    this.orgService.getOrganizationList().subscribe(
      (data: any) => {
      if(data){
        this.orgList = data.filter(obj => obj.isActive == true);
      }
      }
    )
  };

  editCovidTrackingOrg(event) {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    // this.modalOption.size = 'lg';
    const modalRef = this.modalService.open(AddCovidTrackingOrgInfoComponent, this.modalOption);
    modalRef.componentInstance.orgId = event.clinicalOrgId;
    modalRef.componentInstance.orgName = event.clinicalOrgName;
    modalRef.componentInstance.isCovidTracking = event.isCovidTracking ? true : false;

    modalRef.result.then((result) => {
      this.getOrganizationList();

    }).catch((error) => {
      this.getOrganizationList();
    });
  }
}
