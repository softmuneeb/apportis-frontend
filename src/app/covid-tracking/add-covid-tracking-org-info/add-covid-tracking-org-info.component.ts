import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { OrgService } from 'src/app/organization/org.service';
import { CovidTrackingService } from '../covid-tracking.service';

@Component({
  selector: 'app-add-covid-tracking-org-info',
  templateUrl: './add-covid-tracking-org-info.component.html',
  styleUrls: ['./add-covid-tracking-org-info.component.css']
})
export class AddCovidTrackingOrgInfoComponent implements OnInit {

  @Input() public data;
  orgId: number;
  orgName: string;
  isCovidTracking: boolean;
  isEnableTheme: string;
  themeList: any[] = [];
  themeIdList: any[];
  isEnableWaitingRoom: any = false;
  waitingRoomleveltype: any = [];
  orgDetails: any;
  waitingRoomlevelId: number;

  constructor(public activeModal: NgbActiveModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService,
    private covidTrackingServices: CovidTrackingService,
    private orgService: OrgService) { }


  ngOnInit() {
    this.getAllThemes();
    this.getOrganizationDetails();
    if (this.data) {
      this.orgId = this.data.orgId;
      this.orgName = this.data.orgName;
      this.isCovidTracking = this.data.isCovidTracking;
      this.isEnableTheme = this.data.isEnableTheme;

    }
  }

  saveModuleConfigInfo() {
    // this.isCovidTracking
    this.waitingRoomlevelId = this.isEnableWaitingRoom ? this.waitingRoomlevelId : 0;
    this.covidTrackingServices.saveModuleConfigInfo(this.orgId, this.isCovidTracking, this.isEnableTheme, this.themeIdList, this.waitingRoomlevelId).subscribe((data: any) => {
      if (data) {
        this.closeModal();
        this.notifier.notify("success", this.orgSpecificPipe.transform("OrgCovidConfigSavedSuccess"));
      }
    });
  }

  closeModal() {
    this.activeModal.close('Modal Closed');
  }

  getAllThemes() {
    this.orgService.getThemes().subscribe(
      (data: any) => {
        this.themeList = data;
        if (this.themeList.length) {
          this.themeIdList = this.data.themeIdList;
        }

      }
    )
  }

  getWaitingRoomLevelType() {
    this.orgService.getWaitingRoomLevelType().subscribe((list: any) => {
      list.forEach(element => {
        element.value = this.orgSpecificPipe.transform(element.value)
      });
      this.waitingRoomleveltype = list;
      this.waitingRoomleveltype.sort((a, b) => a.value.localeCompare(b.value));
      this.waitingRoomlevelId = this.orgDetails.waitingRoomlevelId;
    });
  }

  getOrganizationDetails() {
    this.orgService.getOrganizationDetails(this.data.orgId).subscribe(
      (info: any) => {
        this.orgDetails = info;
        this.isEnableWaitingRoom = this.orgDetails.waitingRoomlevel != Constants.None ? true : false;
        this.getWaitingRoomLevelType();

      })
  }

}
