import { Component, OnInit } from '@angular/core';
import { EmailConfigService } from './email-config.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EmailConfigPopupComponent } from './email-config-popup/email-config-popup.component';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from '../common/pipes/translate-org-specific.pipe';
import { Constants } from '../app.constants';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-email-config',
  templateUrl: './email-config.component.html',
  styleUrls: ['./email-config.component.css']
})
export class EmailConfigComponent implements OnInit {

  emailConfigList: any[] = [];
  itemTobeDeleted: any;
  deleteConfirm: boolean = false;
  public currentpage: any;

  constructor(public emailconfigService: EmailConfigService
    , private modalService: NgbModal
    , private notifier: NotifierService
    , private orgSpecificPipe: TranslateOrgSpecificPipe
    , private titleService: Title) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.orgSpecificPipe.transform("EmailConfiguration") + " | "+this.orgSpecificPipe.transform("PageTitle"));

    this.getEmailConfigList();
  }

  //get email config list
  getEmailConfigList() {
    this.emailconfigService.getEmailList().subscribe(
      (data: any) => {
        this.emailConfigList = data;
      });
  }

  deleteEmailConfig(id) {
    this.emailconfigService.deleteEmailConfig(id).subscribe(
      (data: any) => {
        this.getEmailConfigList();
      });
  }

  open(id?) {
    const modalRef = this.modalService.open(EmailConfigPopupComponent);
    modalRef.componentInstance.id = id;
    modalRef.result.then((result) => {
      this.getEmailConfigList();
    }).catch((error) => {
    });
  }

  //To delete email from list
  delete() {
    this.emailconfigService.deleteEmailConfig(this.itemTobeDeleted.clinicalOrgId).subscribe(
      (data: any) => {
        this.getEmailConfigList();
        this.notifier.notify('success', this.orgSpecificPipe.transform("DeleteEmailConfigSuccess"))
        this.deleteConfirm = false;
      });
  }

  confirmDelete(deleteData) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

}
