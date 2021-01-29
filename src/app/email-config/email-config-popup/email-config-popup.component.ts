import { Component, OnInit, Input } from '@angular/core';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { EmailConfigDto } from '../email-configDto';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { OrgService } from 'src/app/organization/org.service';
import { EmailConfigService } from '../email-config.service';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-email-config-popup',
  templateUrl: './email-config-popup.component.html',
  styleUrls: ['./email-config-popup.component.css']
})
export class EmailConfigPopupComponent implements OnInit {
  @Input() public id;
  Heading: string = this.orgSpecificPipe.transform("AddConfiguration");
  public emailInfo = new EmailConfigDto;
  selectedOrg: any;
  orgList: any[] = [];
  is_edit: boolean = false;

  constructor(public emailconfigService: EmailConfigService, private orgSpecificPipe: TranslateOrgSpecificPipe,
    public activeModal: NgbActiveModal, private orgService: OrgService
    , private notifier: NotifierService
  ) { }

  ngOnInit() {
    if (this.id > 0) {
      this.Heading = this.orgSpecificPipe.transform("EditConfiguration");
      this.is_edit = true;
    }
    this.getOrganizationList();
  }

  getEmailConfigList(id) {
    this.emailconfigService.getEmailConfig(id).subscribe(
      (data: any) => {
        if (data.clinicalOrgId > 0) {
          this.emailInfo = data;
        }
        else {
          this.emailInfo.clinicalOrgId = id;
        }
      });
  }

  closeModal() {
    this.activeModal.close('Modal Closed');
  }

  getOrganizationList() {
    if (this.id) {
      this.orgService.getOrganizationList().subscribe(
        (data: any) => {
          this.orgList = data.filter(obj => obj.isActive == true);
          if (this.is_edit) {
            this.getEmailConfigList(this.id);
          }
        })
    }
    else {
      this.emailconfigService.getemailOrganizationList().subscribe(
        (data: any) => {
          this.orgList = data;
        })
    }
  }

  onsubmit() {
    if (this.emailInfo != null) {
      this.emailconfigService.updateEmailConfig(this.emailInfo.clinicalOrgId, this.emailInfo).subscribe(
        (data: any) => {
          if (data.status) {
            this.notifier.notify("error", this.orgSpecificPipe.transform("InvalidEmailConfiguration"));
          }
          else {
            this.notifier.notify("success", this.orgSpecificPipe.transform("SuccessEmailConfiguration"));
            this.closeModal();
          }
        }
      )
    }
  }
}
