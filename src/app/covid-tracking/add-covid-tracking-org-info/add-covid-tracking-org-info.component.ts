import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { CovidTrackingService } from '../covid-tracking.service';

@Component({
  selector: 'app-add-covid-tracking-org-info',
  templateUrl: './add-covid-tracking-org-info.component.html',
  styleUrls: ['./add-covid-tracking-org-info.component.css']
})
export class AddCovidTrackingOrgInfoComponent implements OnInit {

  constructor(public activeModal: NgbActiveModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService,
    private covidTrackingServices: CovidTrackingService) { }

  @Input() public orgId;
  @Input() public orgName;
  @Input() public isCovidTracking;

  ngOnInit() {
  }

  saveOrgCovidTrackingInfo() {
    this.isCovidTracking
    this.covidTrackingServices.EnablecovidTrackingOrginfo(this.orgId, this.isCovidTracking).subscribe((data: any) => {
      if (data) {
        this.closeModal();
        this.notifier.notify("success", this.orgSpecificPipe.transform("OrgCovidConfigSavedSuccess"));
      }
    });
  }

  closeModal() {
    this.activeModal.close('Modal Closed');
  }

}
