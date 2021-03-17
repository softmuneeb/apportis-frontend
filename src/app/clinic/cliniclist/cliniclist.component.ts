import { Component, OnInit } from '@angular/core';
import { UserService } from '../../user/user.service';
import { Router } from '@angular/router';
import { AdminService } from '../../user/admin.service';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { Role } from '../../common/role';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Title } from '@angular/platform-browser';
import { Constants } from 'src/app/app.constants';

@Component({
  selector: 'clinic-list',
  templateUrl: './cliniclist.component.html',
  styleUrls: ['./cliniclist.component.css']
})
export class ClinicListComponent implements OnInit {

  public currentpage: any;
  clinicList: ClinicInfo[] = [];

  //confirmation check and item for deleting clinic
  deleteConfirm: boolean = false;
  itemTobeDeleted: ClinicInfo;
  delete_content_name: string;

  constructor(private userService: UserService
    , private adminService: AdminService
    , private router: Router
    , private notifier: NotifierService
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private titleService: Title) { }

  isOrgAdmin(): boolean {
    var ret = false;
    if (this.userService.CurrentUser !== undefined && this.userService.CurrentUser != null) {
      ret = this.userService.CurrentUser.roles[0].indexOf(Role.OrgAdmin) >= 0 ? true : false;
    }
    return ret;
  }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("Clinics") + " | "+this.translateOrgSpecific.transform("PageTitle"));

    this.getClinicList();
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
      }
    )
  }

  edit(clinic: ClinicInfo) {
    this.router.navigate(["/app/clinics/editclinic", clinic.clinicId]);
  }

  delete() {
    this.adminService.deleteClinic(this.itemTobeDeleted.clinicId).subscribe(
      (data: any) => {
        this.getClinicList();
        this.notifier.notify('success', this.translateOrgSpecific.transform("ClinicDeletedMsg"));
        this.deleteConfirm = false;
      }
    )
  }

  confirmDelete(clinic: ClinicInfo) {
    this.delete_content_name = "(" + clinic.clinicName + ") ?";
    this.deleteConfirm = true;
    this.itemTobeDeleted = clinic;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

}
