import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/user/user.service';
import { AdminService } from 'src/app/user/admin.service';
import { Role } from 'src/app/common';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { UserInfo } from 'src/app/user/UserInfo';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { PatientService } from '../patient.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { VALID } from '@angular/forms/src/model';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { NotifierService } from "angular-notifier";

@Component({
    selector: 'app-patient',
    templateUrl: './patient.component.html'
})
export class PatientComponent implements OnInit {
    public isOrgAdmin: boolean = true;
    public userform: FormGroup;
    private userInfo: UserInfo = new UserInfo();
    private addressInfo: AddressInfo = new AddressInfo();
    private userId: number;
    public clinicList: ClinicInfo[];
    public userClinics: number[];
    //public clinicianId: number;
    submitted = false;

    timeZoneList = [
        {'abbreviation' : "NST", 'fullName' : "Newfoundland Standard Time"},
        {'abbreviation' : "NDT", 'fullName' : "Newfoundland Daylight Time"},
        {'abbreviation' : "AST", 'fullName' : "Atlantic Standard Time"},
        {'abbreviation' : "ADT", 'fullName' : "Atlantic Daylight Time"},
        {'abbreviation' : "EST", 'fullName' : "Eastern Standard Time"},
        {'abbreviation' : "EDT", 'fullName' : "Eastern Daylight Time"},
        {'abbreviation' : "CST", 'fullName' : "Central Standard Time"},
        {'abbreviation' : "CDT", 'fullName' : "Central Daylight Time"},
        {'abbreviation' : "MST", 'fullName' : "Mountain Standard Time"},
        {'abbreviation' : "MDT", 'fullName' : "Mountain Daylight Time"},
        {'abbreviation' : "PST", 'fullName' : "Pacific Standard Time"},
        {'abbreviation' : "PDT", 'fullName' : "Pacific Daylight Time"},
        {'abbreviation' : "AKST", 'fullName' : "Alaska Standard Time"},
        {'abbreviation' : "AKDT", 'fullName' : "Alaska Daylight Time"},
        {'abbreviation' : "HAST", 'fullName' : "Hawaii-Aleutian Standard Time"},
        {'abbreviation' : "HADT", 'fullName' : "Hawaii-Aleutian Daylight Time"}
      ];

    constructor(private userService: UserService
        , private adminService: AdminService
        , private fb: FormBuilder
        , private patientService: PatientService
        , private router: Router
        , private route: ActivatedRoute,
        private notifier: NotifierService) { }

    ngOnInit(): void {
        this.userId = 0;
        this.initDefaultForm();
        this.route.params.subscribe(param => {
            if (param['id']) {
                this.userId = param['id'];
                this.patientService.getPatient(this.userId).subscribe((info: any) => {
                    this.userInfo = info;
                    this.addressInfo = info.address;
                    this.initForm();
                });
            }
        })
        this.getClinicList();
        this.showClinics();
    }

    getClinicList() {
        this.adminService.getClinicList().subscribe(
            (data: any) => {
                this.clinicList = data;
            }
        )

    }

    public showClinics() {
        if (this.userService.CurrentUser) {
            if (this.userService.CurrentUser.roles.indexOf(Role.OrgAdmin) == -1) {
                this.isOrgAdmin = false;
            }
        }
        else {
            let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
                if (this.userService.CurrentUser) {
                    if (this.userService.CurrentUser.roles.indexOf(Role.OrgAdmin) == -1) {
                        this.isOrgAdmin = false;
                    }
                    userLoaded.unsubscribe();
                }
            })
        }
    }

    public savePatient() {

        let f: any = this.userform.value;
        if (this.userInfo == null)
            this.userInfo = new UserInfo();
        this.userInfo.firstName = f.firstName;
        this.userInfo.lastName = f.lastName;

        this.userInfo.address = new AddressInfo();
        this.userInfo.clinics = f.clinics;
        this.userInfo.phone = f.phone;
        this.userInfo.email = f.email;
        this.userInfo.address.address1 = this.userform.value.address1;
        this.userInfo.address.address2 = this.userform.value.address2;
        this.userInfo.address.city = this.userform.value.city;
        this.userInfo.address.state = this.userform.value.state;
        this.userInfo.address.zip = this.userform.value.zip;
        this.userInfo.email = f.email;

        this.submitted = true;

        this.patientService.savePatient(this.userInfo).subscribe((data:any) => {
            if (data == "success") {
                this.notifier.getConfig().behaviour.autoHide = 5000;
                this.notifier.notify('success', 'Client information has been saved!')
              this.router.navigate(['app/patient/list']);
            }
            if (data == "exists") {
              this.notifier.getConfig().behaviour.autoHide = false;
              this.notifier.notify('error', 'Please provide a unique email id!');
            }
        })
    }

    initForm() {
        this.userform = this.fb.group({
            'firstName': new FormControl(this.userInfo.firstName, Validators.required),
            'lastName': new FormControl(this.userInfo.lastName, Validators.required),
            'email': new FormControl(this.userInfo.email, [Validators.required, Validators.email]),
            'phone': new FormControl(this.userInfo.phone),
            'address1': new FormControl(this.addressInfo.address1),
            'address2': new FormControl(this.addressInfo.address2),
            'city': new FormControl(this.addressInfo.city),
            'state': new FormControl(this.addressInfo.state),
            'zip': new FormControl(this.addressInfo.zip),
            'clinics': new FormControl(this.userInfo.clinics),
        });
    }

    initDefaultForm() {
        this.userform = this.fb.group({
            'firstName': new FormControl('', Validators.required),
            'lastName': new FormControl('', Validators.required),
            'email': new FormControl('', [Validators.required, Validators.email]),
            'phone': new FormControl(''),
            'address1': new FormControl(''),
            'address2': new FormControl(''),
            'city': new FormControl(''),
            'state': new FormControl(''),
            'zip': new FormControl(''),
            'clinics': new FormControl('')
        });
    }
    get f() { return this.userform.controls; }
}
