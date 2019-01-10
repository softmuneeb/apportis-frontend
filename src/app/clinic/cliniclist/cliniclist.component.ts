import { Component, OnInit } from '@angular/core';
import { UserService } from '../../user/user.service';
import { Router, NavigationExtras } from '@angular/router';
import { AdminService } from '../../user/admin.service';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { Role } from '../../common/role';

@Component({
  selector: 'clinic-list',
  templateUrl: './cliniclist.component.html',
  styleUrls: ['./cliniclist.component.css']
})
export class ClinicListComponent implements OnInit {

  displayedColumns: string[] = ['name', 'city', 'state', 'action'];

  clinicList: ClinicInfo[];


  constructor(private userService: UserService, private adminService: AdminService, private router: Router) { }

  isOrgAdmin(): boolean {
    debugger;
    var ret = false;
    if (this.userService.CurrentUser !== undefined && this.userService.CurrentUser != null) {
      ret = this.userService.CurrentUser.roles[0].indexOf(Role.OrgAdmin) >= 0 ? true : false;
      console.log('Role:' + this.userService.CurrentUser.roles[0]);
    }

    console.log('isOrgAdmin:' + ret);
    return ret;
  }

  ngOnInit() {
    debugger;
    this.getClinicList();
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        debugger;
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
    debugger;
  }

}
