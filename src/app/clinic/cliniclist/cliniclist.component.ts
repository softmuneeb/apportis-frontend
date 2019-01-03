import { Component, OnInit } from '@angular/core';
import { UserService } from '../../user/user.service';
import { Router, NavigationExtras } from '@angular/router';
import { AdminService } from '../../user/admin.service';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';

@Component({
  selector: 'clinic-list',
  templateUrl: './cliniclist.component.html',
  styleUrls: ['./cliniclist.component.css']
})
export class ClinicListComponent implements OnInit {

  displayedColumns: string[] = ['name', 'city', 'state', 'action'];

  clinicList: ClinicInfo[];

  constructor(private userService: UserService, private adminService: AdminService,  private router: Router) { }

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
  
  edit(clinic:ClinicInfo) {
    let params:NavigationExtras = {
      queryParams: {
        "clinic_id": clinic.clinic_id,
        "clinic_name": clinic.clinic_name
      }
    }
    this.router.navigate(["/app/clinics/editclinic"], params);
    debugger;
  }

}
