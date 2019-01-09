import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { UserInfo } from 'src/app/user/UserInfo';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { PatientService } from '../patient.service';

@Component({
    selector: 'app-patient',
    templateUrl: './patient.component.html'
})
export class PatientComponent implements OnInit {
    public isClinician: boolean = true;
    userform: FormGroup;
    userInfo: UserInfo;
    addressInfo: AddressInfo = new AddressInfo();

    constructor(private userService: UserService
        , private fb: FormBuilder
        , private patientService: PatientService) { }

    ngOnInit(): void {
        if (this.userService.CurrentUser) {

        }

        this.initDefaultForm()
    }

    public showClinic(role) {
        if (role != Role.Clinician) {
            this.isClinician = false;
        }
    }

    public savePatient() {
        console.log(this.userform.value);
        let userInfo : any = this.userform.value;
        userInfo.Address = this.addressInfo
        this.patientService.createPatient(this.userform.value).subscribe(() => {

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
            'nickname': new FormControl(''),
            'telemedicinename': new FormControl(''),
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
