import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { UserService } from '../user/user.service';
import { Router } from '@angular/router';
import { ClinicInfo } from '../user/ClinicInfo';

@Component({
  selector: 'app-new-clinic',
  templateUrl: './new-clinic.component.html',
  styleUrls: ['./new-clinic.component.css']
})
export class NewClinicComponent implements OnInit {

  clinicInfo: ClinicInfo;
  name: string;
  address: string;

  firstname: string;
  lastname: string;
  role: string;
  email: string;

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit() {
  }

}
