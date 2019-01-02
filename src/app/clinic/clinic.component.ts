import { Component, OnInit } from '@angular/core';
import { UserService } from '../user/user.service';
import { Router } from '@angular/router';
import { AdminService } from '../user/admin.service';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';

@Component({
  selector: 'app-clinic',
  templateUrl: './clinic.component.html',
  styleUrls: ['./clinic.component.css']
})
export class ClinicComponent implements OnInit {

  clinicList: ClinicInfo[];

  constructor(private userService: UserService, private adminService: AdminService,  private router: Router) { }

  ngOnInit() {
    debugger;
    this.getClinicList();
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
      }
    )
  }

}
