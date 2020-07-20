import { Component, OnInit, Input } from '@angular/core';
import { LicenseInfo } from '../../licenseInfo';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from '../../user.service';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';

@Component({
  selector: 'app-license',
  templateUrl: './license.component.html',
  styleUrls: ['./license.component.css']
})
export class LicenseComponent implements OnInit {

  @Input() public data;

  stateId: number;
  state: string;
  license: string;
  licenseList: any = [];
  stateList: any = [];
  isAdd: boolean = false;
  isEdit: boolean = false;
  licenseInfo: LicenseInfo = new LicenseInfo();
  btnLabel: string = this.orgSpecificPipe.transform("Save");
  licenseInfoId: number = null;
  isExist: boolean = false;

  constructor(public activeModal: NgbActiveModal,
    private userService: UserService,
    private notifier: NotifierService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,

  ) { }

  ngOnInit() {

    if (this.data.action == 'edit') {
      this.isEdit = true;
      this.isExist = false;
      this.btnLabel = this.orgSpecificPipe.transform("Update");;
      this.userService.getStateList().subscribe((result: any) => {
        this.stateList = result;
        this.stateId = this.data.stateId;
        this.license = this.data.licenseNumber;
        this.licenseInfoId = this.data.clinicianLicenseInfoId;
      });

    }
    if (this.data.action == 'add') {
      this.isAdd = true;
      this.userService.getStateList().subscribe((result: any) => {
        this.stateList = result;
      });
    }
    this.getLicenseList();

  }

  onClose() {
    this.activeModal.close('data');
  }

  getLicenseList() {
    this.userService.getLicenseList().subscribe((result: any) => {
      this.licenseList = result;
    });
  }

  saveLicense() {

    this.licenseInfo.stateId = this.stateId;
    this.licenseInfo.licenseNumber = this.license;
    this.licenseInfo.clinicianLicenseInfoId = this.licenseInfoId;

    var filter = this.licenseList.filter(x => x.stateId == this.stateId && x.clinicianLicenseInfoId != this.licenseInfoId);
    this.isExist = filter.length > 0 ? true : false;

    if (this.isExist == false) {
      if (this.isEdit) {

        this.userService.updateLicense(this.licenseInfo).subscribe(
          (data: any) => {
            this.onClose();
          }
        )
      }
      else {
        this.userService.saveLicense(this.licenseInfo).subscribe(
          (data: any) => {
            this.onClose();
          }
        )
      }
    }
  }

  onStateChange(event) {
    this.isExist = false;
  }

}
