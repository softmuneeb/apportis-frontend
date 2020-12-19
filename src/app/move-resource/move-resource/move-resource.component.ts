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

  constructor(private resourceService: ResourcesService
    , private moveResourceService: MoveResourceService
    , private orgService: OrgService
    , private notifier: NotifierService
    , private translateOrgSpecific: TranslateOrgSpecificPipe) { }

  ngOnInit() {
    this.getOrganizationList();
    this.getResourceList();
  }

  getOrganizationList() {
    this.orgService.getOrganizationList().subscribe(
        (data: any) => {
            this.organizationList = data;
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

  checkBoxClick(element){  
      let filter = this.pushResourceList.filter(obj => obj == element);
      if(filter.length){
        this.pushResourceList = this.pushResourceList.filter(obj => obj != element);
      }
      else{
        this.pushResourceList.push(element);
      }
  }

  onResourcePush(){
    this.moveResourceService.pushResource(this.pushResourceList, this.organizationId).subscribe((list: any) => {
      this.pushResourceList = [];
      if(list && list.result){
        this.notifier.notify('warning', list.result + " already pushed to selected organization");
      }
      else{
        this.notifier.notify('success', this.translateOrgSpecific.transform("ResourcePushedSuccess"));
      }
      this.getResourceList();
    })

  }

}
