import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { BulkDataUploadService } from '../bulk-data-upload.service';

@Component({
  selector: 'app-user-import-template-files-popup',
  templateUrl: './user-import-template-files-popup.component.html',
  styleUrls: ['./user-import-template-files-popup.component.css']
})
export class UserImportTemplateFilesPopupComponent implements OnInit {

  constructor(public activeModal: NgbActiveModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private dataUploadServices: BulkDataUploadService,
    private notifier: NotifierService
  ) { }
  roleList:any[]=[];
  ngOnInit(): void {
    this.GetUserRoles();
  }
  GetUserRoles() {
    this.dataUploadServices.getuserRolelist().subscribe(
      (data: any) => {
        debugger;
        data.forEach(element => {
          element.role_name = this.orgSpecificPipe.transform(element.role_name)
        });
        this.roleList = data;
        this.roleList.sort((a, b) => a.role_name.localeCompare(b.role_name));

      });
  }
  closeModal() {
    this.activeModal.close('Modal Closed');
  }


  downloadFile(obj) {
    debugger;
    this.dataUploadServices.DownloadSample(obj.application_role_id).subscribe(data => {
      const downloadedFile = new Blob([data]);
      const a = document.createElement('a');
      a.setAttribute('style', 'display:none;');
      document.body.appendChild(a);
      a.download = obj.role_name+"-Template.xlsx"
      a.href = URL.createObjectURL(downloadedFile);
      a.target = '_blank';
      a.click();
      document.body.removeChild(a);
    });
  }


}
