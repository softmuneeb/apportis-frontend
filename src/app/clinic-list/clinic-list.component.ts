import { Component, OnInit } from '@angular/core';
import { UserService } from '../user/user.service';
import { Router } from '@angular/router';
import { AdminService } from '../user/admin.service';
import { ClinicInfo } from '../user/ClinicInfo';

@Component({
  selector: 'app-clinic-list',
  templateUrl: './clinic-list.component.html',
  styleUrls: ['./clinic-list.component.css']
})
export class ClinicListComponent implements OnInit {

  clinicList: ClinicInfo[];

  constructor(private userService: UserService, private adminService: AdminService,  private router: Router) { }

  ngOnInit() {
    debugger;
    this.getClinicList(this.userService.CurrentUser.clinical_org_id);
  }

  getClinicList(orgId: number) {
    this.adminService.getClinicList(orgId).subscribe(
      (data: any) => {
        debugger;
        this.clinicList = data;
      }
    )
  }

  onClink() {
    this.router.navigate(["/app/clinic"]);
  }
}
