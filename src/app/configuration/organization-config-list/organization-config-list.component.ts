import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { OrgService } from 'src/app/organization/org.service';
import { AddOrganizationConfigComponent } from '../add-organization-config/add-organization-config.component';

@Component({
  selector: 'app-organization-config-list',
  templateUrl: './organization-config-list.component.html',
  styleUrls: ['./organization-config-list.component.css']
})
export class OrganizationConfigListComponent implements OnInit {
  public currentpage: any;
  constructor(private orgService: OrgService
    , private modalService: NgbModal
    , private orgSpecificPipe: TranslateOrgSpecificPipe
    , private titleService: Title) { }

  orgList: any[] = [];
  modalOption: NgbModalOptions = {};
  searchText: any;

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.orgSpecificPipe.transform('ModuleConfiguration') + ' |  ' + this.orgSpecificPipe.transform('PageTitle'));
    this.getOrganizationList();
  }

  getOrganizationList() {
    this.orgService.getOrganizationList().subscribe(
      (data: any) => {
        if (data) {
          this.orgList = data.filter(obj => obj.isActive == true);
        }
      }
    );
  }

  editCovidTrackingOrg(event) {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'modalstyle';
    const modalRef = this.modalService.open(AddOrganizationConfigComponent, this.modalOption);
    modalRef.componentInstance.data = { orgId: event.clinicalOrgId, orgName: event.clinicalOrgName, isCovidTracking: event.isCovidTracking ? true : false, isEnableTheme: event.isEnableTheme ? true : false, themeIdList: event.themeIdList };
    modalRef.result.then((result) => {
      this.getOrganizationList();
    }).catch((error) => {
      this.getOrganizationList();
    });
  }

}
