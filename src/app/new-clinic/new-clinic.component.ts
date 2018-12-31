import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { UserService } from '../user/user.service';
import { Router } from '@angular/router';
import { ClinicInfo } from '../user/ClinicInfo';
import { AdminService } from '../user/admin.service';
import { AddressInfo } from '../user/AddressInfo';

@Component({
  selector: 'app-new-clinic',
  templateUrl: './new-clinic.component.html',
  styleUrls: ['./new-clinic.component.css']
})
export class NewClinicComponent implements OnInit {

  clinicInfo: ClinicInfo = new ClinicInfo();
  addressInfo: AddressInfo = new AddressInfo();
  name: string;
  address: string;

  firstname: string;
  lastname: string;
  role: string;
  email: string;

  roleList: string[] = ['Patient', 'Clinician', 'Clinic Administrator'] ;

  constructor(private userService: UserService, private adminService: AdminService, private router: Router) { }

  ngOnInit() {
  }

  createNewClinic() {
    var tempAddress = this.address.split(",");
    if (tempAddress.length == 4) {
      this.addressInfo.address1 = tempAddress[0];
      this.addressInfo.city = tempAddress[1];
      this.addressInfo.state = tempAddress[2];
      this.addressInfo.zip_code = tempAddress[3];
    }
    else if (tempAddress.length == 5) { 
      this.addressInfo.address1 = tempAddress[0];
      this.addressInfo.address2 = tempAddress[1];
      this.addressInfo.city = tempAddress[2];
      this.addressInfo.state = tempAddress[3];
      this.addressInfo.zip_code = tempAddress[4];  
    }
    debugger;
    this.clinicInfo.address_id = 1;
    this.clinicInfo.clinic_name = this.name;
    this.clinicInfo.clinical_org_id = 1;
    this.clinicInfo.clinic_img_id = '1';
    this.adminService.createClinic(this.clinicInfo, this.addressInfo).subscribe(
      (data:any) => {
        window.alert("A new clinic has been created");
        this.router.navigate(["/app/dashboard"]);
      }
    )
  }
}
