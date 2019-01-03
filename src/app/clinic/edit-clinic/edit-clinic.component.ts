import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';
import { ClinicInfo } from '../ClinicInfo';
import { AdminService } from 'src/app/user/admin.service';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { ActivatedRoute } from '@angular/router';
import { UserInfo } from 'src/app/user/UserInfo';


@Component({
  selector: 'app-new-clinic',
  templateUrl: './edit-clinic.component.html',
  styleUrls: ['./edit-clinic.component.css']
})
export class EditClinicComponent implements OnInit {

  @Input() clinicInfo: ClinicInfo = new ClinicInfo();
  addressInfo: AddressInfo = new AddressInfo();
  userInfo: UserInfo = new UserInfo();
  name: string;
  address: string;

  firstname: string;
  lastname: string;
  role: string;
  email: string;
  initDone:boolean = false;

  roleList: string[] = [] ;
 
  constructor(private userService: UserService, private adminService: AdminService, private router: Router, private route: ActivatedRoute) { 

  }

  ngOnInit() {
    this.getApplicationRole();
    /*
    this.route.queryParams.subscribe(params => {
      debugger;
      this.clinicInfo.clinic_id = params["clinic_id"];
      this.clinicInfo.clinic_name = params["clinic_name"];
      
    });
    */
    debugger;
    this.clinicInfo.clinic_id = this.route.snapshot.queryParams['clinic_id'];
    this.clinicInfo.clinic_name = this.route.snapshot.queryParams['clinic_name'];
    this.initDone = true;
   
  }

  createNewClinic() {
    this.adminService.createClinic(this.clinicInfo).subscribe(
      (data:any) => {
        window.alert("A new clinic has been created");
        this.router.navigate(["/app/clinics"]);
      }
    )
  }

  getApplicationRole() {
    this.adminService.getApplicationRole().subscribe(
      (data: any) => {
        this.roleList = data;
      }
    )
  }

  
}
