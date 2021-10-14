import { Component, Input, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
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
  isEnableTheme: boolean;
  themeList: any[] = [];
  themeIdList: any[];
  isEnableWaitingRoom: any = false;
  waitingRoomleveltype: any = [];
  orgDetails: any;
  waitingRoomlevelId: number;
  isClientAppointmentBook = false;
  isSchool_University = false;
  isEnableDonation = false;
  paymentUrl: string;
  isEnableSponsor = false;
  isEnableReferal = false;

  constructor(public activeModal: NgbActiveModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService,
    private covidTrackingServices: CovidTrackingService,
    private orgService: OrgService,
    private titleService: Title) { }


  ngOnInit() {
    // set title
    this.titleService.setTitle(this.orgSpecificPipe.transform('ModuleConfiguration') + ' | ' + this.orgSpecificPipe.transform('PageTitle'));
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
    this.waitingRoomlevelId = this.isEnableWaitingRoom ? this.waitingRoomlevelId : 0;
    this.paymentUrl = this.isEnableDonation ? this.paymentUrl.trim() : null;
    this.covidTrackingServices.saveModuleConfigInfo(this.orgId, this.isCovidTracking, this.isEnableTheme, this.themeIdList, this.waitingRoomlevelId, this.isClientAppointmentBook, this.isEnableDonation, this.paymentUrl, this.isEnableSponsor, this.isEnableReferal).subscribe((data: any) => {
      if (data) {
        this.closeModal();
        this.notifier.notify('success', this.orgSpecificPipe.transform('OrgCovidConfigSavedSuccess'));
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
    );
  }

  getWaitingRoomLevelType() {
    this.orgService.getWaitingRoomLevelType().subscribe((list: any) => {
      list.forEach(element => {
        element.value = this.orgSpecificPipe.transform(element.value);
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
        if (this.orgDetails.organizationType == Constants.SchoolDistrict ||this.orgDetails.organizationType == Constants.School || this.orgDetails.organizationType == Constants.University || this.orgDetails.organizationType == Constants.SchoolDistrict) {
          this.isSchool_University = true;
        }
        this.isEnableWaitingRoom = this.orgDetails.waitingRoomlevel != Constants.None ? true : false;
        this.isClientAppointmentBook = this.orgDetails.isClientAppointmentBook ? this.orgDetails.isClientAppointmentBook : false;
        this.isEnableDonation = this.orgDetails.isEnableDonation ? this.orgDetails.isEnableDonation : false;
        this.paymentUrl = this.orgDetails.paymentUrl;
        this.isEnableSponsor = this.orgDetails.isEnableSponsor ? this.orgDetails.isEnableSponsor : false;
        this.isEnableReferal = this.orgDetails.isEnableReferal ? this.orgDetails.isEnableReferal : false;
        this.getWaitingRoomLevelType();
      });
  }

}
