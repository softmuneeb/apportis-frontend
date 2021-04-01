import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { OrgService } from 'src/app/organization/org.service';
import { AddCovidTrackingOrgInfoComponent } from '../add-covid-tracking-org-info/add-covid-tracking-org-info.component';

@Component({
  selector: 'app-covid-tracking-org-info',
  templateUrl: './covid-tracking-org-info.component.html',
  styleUrls: ['./covid-tracking-org-info.component.css']
})
export class CovidTrackingOrgInfoComponent implements OnInit {

  public currentpage: any;

  constructor(private orgService: OrgService
    , private modalService: NgbModal
    , private orgSpecificPipe: TranslateOrgSpecificPipe
    , private titleService: Title) { }

  orgList: any[] = [];
  modalOption: NgbModalOptions = {};
  searchText: any;

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.orgSpecificPipe.transform("CovidTrackingMenu") + " | "+this.orgSpecificPipe.transform("PageTitle"));
    this.getOrganizationList();
  }

  getOrganizationList() {
    this.orgService.getOrganizationList().subscribe(
      (data: any) => {
        if (data) {
          debugger;
          this.orgList = data.filter(obj => obj.isActive == true);
        }
      }
    )
  };

  editCovidTrackingOrg(event) {
    debugger;
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'modalstyle';
    const modalRef = this.modalService.open(AddCovidTrackingOrgInfoComponent, this.modalOption);
    modalRef.componentInstance.data = { orgId: event.clinicalOrgId, orgName: event.clinicalOrgName, isCovidTracking: event.isCovidTracking ? true : false, isEnableTheme: event.isEnableTheme ? true : false, themeIdList: event.themeIdList }
    modalRef.result.then((result) => {
      this.getOrganizationList();
    }).catch((error) => {
      this.getOrganizationList();
    });
  }
}
