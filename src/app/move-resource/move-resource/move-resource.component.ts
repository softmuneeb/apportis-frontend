import { Component, OnInit } from '@angular/core';
import { NotifierService } from 'angular-notifier';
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

  constructor(private resourceService: ResourcesService
    , private moveResourceService: MoveResourceService
    , private orgService: OrgService
    , private notifier: NotifierService
    , private translateOrgSpecific: TranslateOrgSpecificPipe) { }

  ngOnInit() {
    this.getOrganizationList();
    this.getResourceList();
    this.getExternalLinkList();
  }

  getOrganizationList() {
    this.orgService.getOrganizationList().subscribe(
        (data: any) => {
            this.organizationList = data.filter(obj => obj.isActive == true);
            if(this.organizationList.length){
              this.organizationId = this.organizationList[0].clinicalOrgId;
            }
        }
    )
}

  getResourceList() {
    this.resourceService.getResourceList().subscribe((list: any) => {
      if (list) {
        this.resourceList = list;
      }
    });
  }

  getExternalLinkList() {
    this.resourceService.ExternalLinkList().subscribe((list: any) => {
      if (list) {
        this.externalLinkList = list;
      }
    });
  }

  checkBoxClick(element){  

  var totalSelected =  0;
      this.resourceList.forEach(element => {
          if(element.checked){
            totalSelected++;
          }
        });
    this.selectAll = totalSelected === this.resourceList.length;
  this.pushResourceList = this.resourceList.filter(obj => obj.checked == true);
  return true;

  }

  onResourcePush(){
    let pushList: any[] =[];
    pushList = this.pushResourceList.concat(this.pushExternalList);
    this.moveResourceService.pushResource(pushList, this.organizationId).subscribe((list: any) => {
      this.pushResourceList = [];
      this.pushExternalList = [];
      this.selectAll = false;
      this.selectAllExternalLink = false;
      if(list && list.result){
        this.notifier.notify('warning', list.result + " already pushed to selected organization");
      }
      else{
        this.notifier.notify('success', this.translateOrgSpecific.transform("ResourcePushedSuccess"));
      }
      this.getResourceList();
      this.getExternalLinkList();
    })

  }

  onSelectAll(){
      this.selectAll = !this.selectAll;
      this.resourceList.forEach(element => {
        element.checked = this.selectAll;
      });  
      this.pushResourceList = this.resourceList.filter(obj => obj.checked == true);
  }

  selectExternalLink(element) {
    var totalSelected = 0;
    this.externalLinkList.forEach(element => {
      if (element.checked) {
        totalSelected++;
      }
    });
    this.selectAllExternalLink = totalSelected === this.externalLinkList.length;
    this.pushExternalList = this.externalLinkList.filter(obj => obj.checked == true);
    return true;
  }

  onSelectAllExternalLink(){
    this.selectAllExternalLink = !this.selectAllExternalLink;
    this.externalLinkList.forEach(element => {
      element.checked = this.selectAllExternalLink;
    });  
    this.pushExternalList = this.externalLinkList.filter(obj => obj.checked == true);
  }

}
