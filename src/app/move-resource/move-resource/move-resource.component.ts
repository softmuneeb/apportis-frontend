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
    this.moveResourceService.pushResource(this.pushResourceList, this.organizationId).subscribe((list: any) => {
      this.pushResourceList = [];
      this.selectAll = false;
      if(list && list.result){
        this.notifier.notify('warning', list.result + " already pushed to selected organization");
      }
      else{
        this.notifier.notify('success', this.translateOrgSpecific.transform("ResourcePushedSuccess"));
      }
      this.getResourceList();
    })

  }

  onSelectAll(){
      this.selectAll = !this.selectAll;
      this.resourceList.forEach(element => {
        element.checked = this.selectAll;
      });  
      this.pushResourceList = this.resourceList.filter(obj => obj.checked == true);
  }

}
