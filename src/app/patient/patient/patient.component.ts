import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { UserInfo } from 'src/app/user/UserInfo';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { PatientService } from '../patient.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-patient',
    templateUrl: './patient.component.html'
})
export class PatientComponent implements OnInit {
    public isClinician: boolean = true;
    public userform: FormGroup;
    private userInfo: UserInfo;
    private addressInfo: AddressInfo = new AddressInfo();
    private userId: number;
    public clinics: any[];
    public clinicians: any[];
    public clinicId: number;
    public clinicianId: number;

    constructor(private userService: UserService
        , private fb: FormBuilder
        , private patientService: PatientService
        , private router: Router
        , private route: ActivatedRoute) { }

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
        if (this.userService.CurrentUser) {
            this.showClinic(this.userService.CurrentUser.roles)
        }
        else {
            this.userService.userInfoLoaded.subscribe(info => {
                this.showClinic(this.userService.CurrentUser.roles)
            })
        }

        this.patientService.getClinics().subscribe((clinics: any[]) => {
            this.clinics = clinics;
            if (clinics.length == 1) {
                this.clinicId = clinics[0].clinicId;
                this.loadClinicians(clinics[0].clinicId);
            }
        });
    }

    public clinicChanged() {
        this.loadClinicians(this.clinicId)
    }

    private loadClinicians(clinicId: number) {
        this.patientService.loadClinicians(clinicId).subscribe((list: any[]) => {
            this.clinicians = list;
        });
    }

    public showClinic(role) {
        if (role.indexOf(Role.Clinician) == -1) {
            this.isClinician = false;
        }
    }

    public savePatient() {
        let userInfo: any = this.userform.value;
        userInfo.Address = {};
        userInfo.clinicId = this.clinicId;
        userInfo.clinicianRefId = this.clinicianId;
        userInfo.apportisUserId = this.userId;
        userInfo.Address.address1 = this.userform.value.address1;
        userInfo.Address.address2 = this.userform.value.address2;
        userInfo.Address.city = this.userform.value.city;
        userInfo.Address.state = this.userform.value.state;
        userInfo.Address.zip = this.userform.value.zip;

        this.patientService.savePatient(userInfo).subscribe(() => {
            this.router.navigate(['app/patient/list']);
        });
    }

    initForm() {
        this.userform = this.fb.group({
            'firstname': new FormControl(this.userInfo.firstName, Validators.required),
            'lastname': new FormControl(this.userInfo.lastName, Validators.required),
            'email': new FormControl(this.userInfo.email, [Validators.required, Validators.email]),
            'phone': new FormControl(this.userInfo.phone),
            'address1': new FormControl(this.addressInfo.address1),
            'address2': new FormControl(this.addressInfo.address2),
            'city': new FormControl(this.addressInfo.city),
            'state': new FormControl(this.addressInfo.state),
            'zip': new FormControl(this.addressInfo.zip),
        });
    }

    initDefaultForm() {
        this.userform = this.fb.group({
            'firstname': new FormControl('', Validators.required),
            'lastname': new FormControl('', Validators.required),
            'email': new FormControl('', [Validators.required, Validators.email]),
            'phone': new FormControl(''),
            'address1': new FormControl(''),
            'address2': new FormControl(''),
            'city': new FormControl(''),
            'state': new FormControl(''),
            'zip': new FormControl(''),
        });
    }
}
