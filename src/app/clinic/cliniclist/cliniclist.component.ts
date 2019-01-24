import { Component, OnInit } from '@angular/core';
import { UserService } from '../../user/user.service';
import { Router, NavigationExtras } from '@angular/router';
import { AdminService } from '../../user/admin.service';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { Role } from '../../common/role';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'clinic-list',
  templateUrl: './cliniclist.component.html',
  styleUrls: ['./cliniclist.component.css']
})
export class ClinicListComponent implements OnInit {

  displayedColumns: string[] = ['name', 'city', 'state', 'action'];

  clinicList: ClinicInfo[];

  //confirmation check and item for deleting clinic
  deleteConfirm: boolean = false;
  itemTobeDeleted: ClinicInfo;

  constructor(private userService: UserService, private adminService: AdminService, private router: Router, private notifier: NotifierService) { }

  isOrgAdmin(): boolean {
    var ret = false;
    if (this.userService.CurrentUser !== undefined && this.userService.CurrentUser != null) {
      ret = this.userService.CurrentUser.roles[0].indexOf(Role.OrgAdmin) >= 0 ? true : false;
      console.log('Role:' + this.userService.CurrentUser.roles[0]);
    }

    console.log('isOrgAdmin:' + ret);
    return ret;
  }

  ngOnInit() {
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
    let params: NavigationExtras = {
      queryParams: {
        "": clinic.clinicId
      }
    }
    this.router.navigate(["/app/clinics/editclinic"], params);
  }

  //I wrote the delete function(here and backend), though per discussion with Rao I think we should discuss pop-up confirmation before deletion. I remove the method from html because I dont want us accidentally clicked on it and 
  delete() {
    this.adminService.deleteClinic(this.itemTobeDeleted.clinicId).subscribe(
      (data: any) => {
        this.getClinicList();
        this.notifier.notify('success', 'Clinic has been deleted')
        this.deleteConfirm = false;
      }
    )
  }

  confirmDelete(clinic: ClinicInfo) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = clinic;
  }

  cancelDelete(){
    this.deleteConfirm = false;
  }

}
