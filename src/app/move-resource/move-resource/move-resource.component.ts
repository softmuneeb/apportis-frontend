import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { ResourceSearchfilterPipe } from 'src/app/common/pipes/resource-searchfilter.pipe';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { OrgService } from 'src/app/organization/org.service';
import { ResourcesService } from 'src/app/resources/resources.service';
import { MoveResourceService } from '../move-resource.service';

@Component({
  selector: 'app-move-resource',
  templateUrl: './move-resource.component.html',
  styleUrls: ['./move-resource.component.css']
})
export class MoveResourceComponent implements OnInit {

  resourceList: any[] = [];
  organizationList: any[] = [];
  organizationId: number = 0;
  resourceIdList: number[] = [];
  pushResourceList: any[] = [];
  selectAll: boolean = false;
  selectAllExternalLink: boolean = false;
  externalLinkList: any[] = [];
  pushExternalList: any[] = [];
  searchText: any;
  searchLinkText: any;
  public currentpage: any;
  public link_currentpage: any;
  searchedDocItems: any[] = [];
  searchedLinkItems: any[] = [];
  public ascDocSort = false;
  public ascLinkSort = false;

  constructor(private resourceService: ResourcesService
    , private moveResourceService: MoveResourceService
    , private orgService: OrgService
    , private notifier: NotifierService
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private searchPipe: ResourceSearchfilterPipe
    , private titleService: Title) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("MoveResources") + " | "+this.translateOrgSpecific.transform("PageTitle"));
    
    this.getOrganizationList();
    this.getResourceList();
    this.getExternalLinkList();
  }

  getOrganizationList() {
    this.orgService.getOrganizationList().subscribe(
      (data: any) => {
        this.organizationList = data.filter(obj => obj.isActive == true);
        if (this.organizationList.length) {
          this.organizationId = this.organizationList[0].clinicalOrgId;
        }
      }
    )
  }

  getResourceList() {
    this.resourceService.getResourceList().subscribe((list: any) => {
      if (list) {
        this.resourceList = list;
        this.searchedDocItems = list;
      }
    });
  }

  getExternalLinkList() {
    this.resourceService.ExternalLinkList().subscribe((list: any) => {
      if (list) {
        this.externalLinkList = list;
        this.searchedLinkItems = list;
      }
    });
  }

  checkBoxClick(element) {
    var totalSelected = 0;
    this.searchedDocItems.forEach(element => {
      if (element.checked) {
        totalSelected++;
      }
    });
    this.selectAll = totalSelected === this.searchedDocItems.length;
    this.pushResourceList = this.resourceList.filter(obj => obj.checked == true);
    return true;
  }

  onResourcePush() {
    let pushList: any[] = [];
    pushList = this.pushResourceList.concat(this.pushExternalList);
    this.moveResourceService.pushResource(pushList, this.organizationId).subscribe((list: any) => {
      this.pushResourceList = [];
      this.pushExternalList = [];
      this.selectAll = false;
      this.selectAllExternalLink = false;
      this.searchLinkText = null;
      this.searchText = null;
      if (list && list.result) {
        this.notifier.notify('warning', list.result + " already pushed to selected organization");
      }
      else {
        this.notifier.notify('success', this.translateOrgSpecific.transform("ResourcePushedSuccess"));
      }
      this.getResourceList();
      this.getExternalLinkList();
    })
  }

  onSelectAll() {
    this.selectAll = !this.selectAll;
    this.searchedDocItems.forEach(element => {
      element.checked = this.selectAll;
    });
    this.pushResourceList = this.resourceList.filter(obj => obj.checked == true);
  }

  selectExternalLink(element) {
    var totalSelected = 0;
    this.searchedLinkItems.forEach(element => {
      if (element.checked) {
        totalSelected++;
      }
    });
    this.selectAllExternalLink = totalSelected === this.searchedLinkItems.length;
    this.pushExternalList = this.externalLinkList.filter(obj => obj.checked == true);
    return true;
  }

  onSelectAllExternalLink() {
    this.selectAllExternalLink = !this.selectAllExternalLink;
    this.searchedLinkItems.forEach(element => {
      element.checked = this.selectAllExternalLink;
    });
    this.pushExternalList = this.externalLinkList.filter(obj => obj.checked == true);
  }

  onDocChange(value) {
    this.searchedDocItems = this.searchPipe.transform(this.resourceList, value);
    var totalSelected = 0;
    this.searchedDocItems.forEach(element => {
      if (element.checked) {
        totalSelected++;
      }
    });
    this.selectAll = (totalSelected === this.searchedDocItems.length && this.searchedDocItems.length > 0) ? true : false;
  }

  onLinkChange(value) {
    this.searchedLinkItems = this.searchPipe.transform(this.externalLinkList, value);
    var totalSelected = 0;
    this.searchedLinkItems.forEach(element => {
      if (element.checked) {
        totalSelected++;
      }
    });
    this.selectAllExternalLink = (totalSelected === this.searchedLinkItems.length && this.searchedLinkItems.length>0) ? true : false;
  }


  docCategorySort() {
    this.ascDocSort = !this.ascDocSort;
    if (this.ascDocSort) {
      this.searchedDocItems.sort((a, b) => a.category.localeCompare(b.category));
    }
    else {
      this.searchedDocItems.sort((a, b) => b.category.localeCompare(a.category));
    }
  }

  linkCategorySort() {
    this.ascLinkSort = !this.ascLinkSort;
    if (this.ascLinkSort) {
      this.searchedLinkItems.sort((a, b) => a.category.localeCompare(b.category));
    }
    else {
      this.searchedLinkItems.sort((a, b) => b.category.localeCompare(a.category));
    }
  }

}
