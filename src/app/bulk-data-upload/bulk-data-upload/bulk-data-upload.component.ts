import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { BulkDataUploadService } from '../bulk-data-upload.service';

@Component({
  selector: 'app-bulk-data-upload',
  templateUrl: './bulk-data-upload.component.html',
  styleUrls: ['./bulk-data-upload.component.css']
})
export class BulkDataUploadComponent implements OnInit {

  constructor(public activeModal: NgbActiveModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private dataUploadServices: BulkDataUploadService,
    private notifier: NotifierService
  ) { }
  uploadFor: number = 0;
  docUrl: string;
  selectedFile: File = null;
  roleList: any[] = [];
  filetypes: string[] = ['xls', 'xlsx'];
  fileUrl: string = "";
  isFileSet: boolean = false;
  is_edit: boolean = false;
  is_valid: boolean = false;
  is_externalLink: boolean = false;
  public _resourceFileUrl: string;
  is_university: boolean = false;
  get resourceFileUrl(): any {
    return this._resourceFileUrl;
  }
  set resourceFileUrl(user: any) {
    this._resourceFileUrl = user;
    this.isFileSet = true;
  }

  ngOnInit() {
    this.GetUserRoles();
  }
  fileChanged(files, e) {
    var _the = this;

    var fileName, fileExtension;

    if (files && files[0]) {

      fileName = files[0].name;
      this.docUrl = fileName;

      fileExtension = fileName.replace(/^.*\./, '');
      if (this.filetypes.find(ele => ele == fileExtension)) {
        if (files[0].size < 5242880) {
          var reader = new FileReader();
          reader.onload = function (e: any) {
            _the.fileUrl = e.target.result;
          }
          reader.readAsDataURL(files[0]);
          this.selectedFile = files[0];
          this.isFileSet = true;
          this.is_valid = true;

          reader.onload = (_event) => {
            this.resourceFileUrl = reader.result;
          }
        }
        else {
          this.notifier.notify("error", this.orgSpecificPipe.transform("FailedToUploadFile"));

          this.docUrl = '';
          this.is_valid = false;

        }
      }

      else {
        this.docUrl = '';
        this.is_valid = false;

      }


    }
  }

  sponsorImageClicked() {
    var elem = document.getElementById('sponsorFile');
    if (elem && document.createEvent) {
      var evt = document.createEvent("MouseEvents");
      evt.initEvent("click", true, false);
      elem.dispatchEvent(evt);
    }
  }


  GetUserRoles() {
    this.dataUploadServices.getuserRolelist().subscribe(
      (data: any) => {
        data.forEach(element => {
          element.role_name = this.orgSpecificPipe.transform(element.role_name)
        });
        this.roleList = data;
        this.roleList.sort((a, b) => a.role_name.localeCompare(b.role_name));

      });
  }
  saveUploadInfo() {
    this.dataUploadServices.uploadBulkData(this.uploadFor, this.docUrl, this.selectedFile).subscribe(
      (data: any) => {
        this.notifier.notify("success", this.orgSpecificPipe.transform("UploadSuccessfully"));

        this.closeModal();

      });
  }
  //closePopup
  closeModal() {
    this.activeModal.close('Modal Closed');
  }

  downloadFile() {
    this.dataUploadServices.DownloadSample(this.uploadFor).subscribe(data => {
      const downloadedFile = new Blob([data]);
      const a = document.createElement('a');
      a.setAttribute('style', 'display:none;');
      document.body.appendChild(a);
      a.download = "Sample-file.xlsx";
      a.href = URL.createObjectURL(downloadedFile);
      a.target = '_blank';
      a.click();
      document.body.removeChild(a);
    });
  }
}
