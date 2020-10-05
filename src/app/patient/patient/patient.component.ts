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
import { NotifierService } from "angular-notifier";
import { OrgService } from 'src/app/organization/org.service';
import { Constants } from 'src/app/app.constants';
import { DatePipe } from '@angular/common';
import { TelPipe } from 'src/app/common/pipes/tel.pipe';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';

@Component({
    selector: 'app-patient',
    templateUrl: './patient.component.html',
    styleUrls: ['./patient.component.css'],

})
export class PatientComponent implements OnInit {
    public isOrgAdmin: boolean = true;
    public userform: FormGroup;
    public userInfo: UserInfo = new UserInfo();
    public addressInfo: AddressInfo = new AddressInfo();
    public userId: number;
    public clinicList: ClinicInfo[];
    public userClinics: number[];
    //public clinicianId: number;
    submitted = false;
    public allClinicianList: any = [];
    public clinicianList: any = [];
    age: number = 0;

    public appuserId: number;
    timeZoneList: any = [];
    // for app user details
    appUserdata: any = [];
    role: string;
    isEnableClientMap: boolean = true;
    ClientLabel:string = Constants.Client;
    ClinicianLabel:string = Constants.Clinician;
    heading: string = this.translateOrgSpecific.transform("NewClient");
    familyRelationList: any = [];

    constructor(private userService: UserService
        , private adminService: AdminService
        , private fb: FormBuilder
        , private patientService: PatientService
        , private router: Router
        , private route: ActivatedRoute
        , private orgService: OrgService
        , public datepipe: DatePipe,
        private notifier: NotifierService,
        private tel :TelPipe
        ,private translateOrgSpecific: TranslateOrgSpecificPipe) { }

    ngOnInit(): void {
        this.userId = 0;
        this.initDefaultForm();
        this.userService.getUserInfo().subscribe((info: any) => {
            if (info) {
                this.isEnableClientMap = info.isEnableClientMap
                this.role = info.roles[0];
                this.appuserId = info.apportisUserId;

            }

        });
        this.route.params.subscribe(param => {
            if (param['id']) {
                this.heading = this.translateOrgSpecific.transform("EditClient");
                this.userId = param['id'];
                this.userService.getUserTimezone().subscribe(
                    (data: any) => {
                        data = Object.entries(data);
                        for (let timezone of data) {
                            this.timeZoneList.push({ "fullName": timezone[0], "abbreviation": timezone[1][0] });
                        }

                        this.getPatientInfo();



                    }
                )
            }
            else {

                this.getUserTimezone();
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

    getPatientInfo() {

        //              
        this.patientService.getPatient(this.userId).subscribe((info: any) => {
            info.phone = this.tel.transform(info.phone)
            this.userInfo = info;
            this.addressInfo = info.address;
            this.familyRelationList = this.userInfo.relationDetail;
            if (this.addressInfo.zip != null && this.addressInfo.zip != undefined && this.addressInfo.zip.length > 5) {
                this.addressInfo.zip = this.addressInfo.zip.substring(0, 5);
              }
            this.initForm();
        });

    }




    public showClinics() {
      

        if (this.userService.CurrentUser) {
            if (this.userService.CurrentUser.roles.indexOf(Role.OrgAdmin) == -1) {
                this.isOrgAdmin = false;
            }
            if(this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA){
                     
                this.ClientLabel = Constants.Participants;
                this.ClinicianLabel=Constants.CaseManager;
            }    
       
        }
        else {
            let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
                if (this.userService.CurrentUser) {

                    if (this.userService.CurrentUser.roles.indexOf(Role.OrgAdmin) == -1) {

                        this.isOrgAdmin = false;

                    }
                    if(this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA){
                        this.ClientLabel = Constants.Participants;
                        this.ClinicianLabel=Constants.CaseManager;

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
        this.userInfo.phone = f.phone ? f.phone : null;
        if(this.userInfo.phone != null && this.userInfo.phone != undefined){
            let ph = this.userInfo.phone;
            ph = ph.split('-').join('');
            this.userInfo.phone=ph;
        }
        
        this.userInfo.dob = f.dob ? this.datepipe.transform(new Date(f.dob), 'yyyy-MM-dd') : null;
        this.userInfo.email = f.email;
        this.userInfo.address.address1 = this.userform.value.address1;
        this.userInfo.address.address2 = this.userform.value.address2;
        this.userInfo.address.city = this.userform.value.city;
        this.userInfo.address.state = this.userform.value.state;
        this.userInfo.address.zip = this.userform.value.zip;
        this.userInfo.email = f.email;
        this.userInfo.timeZone = this.userform.value.timeZone;
        // push to clinics array (Clinics added by admins)
        if (this.userInfo.clinicsNotinAppuser != undefined && this.userInfo.clinicsNotinAppuser.length > 0) {
            this.userInfo.clinicsNotinAppuser.forEach(element => {
                this.userInfo.clinics.push(element)
            });
        }

        if (this.role == this.ClinicianLabel) {
            this.userInfo.clinicians = [this.appuserId];

        }
        else {
            this.userInfo.clinicians = f.clinicians;

        }

        if (this.userInfo.cliniciansNotInAppUser != undefined && this.userInfo.cliniciansNotInAppUser.length > 0) {
            this.userInfo.cliniciansNotInAppUser.forEach(element => {
                this.userInfo.clinicians.push(element)
            });
        }

        this.submitted = true;
        if (this.userId > 0) {
            this.patientService.CheckUnmappedClinicswithAppointments(this.userId, this.userInfo.clinics).subscribe((clinicsdata: any) => {
                if (clinicsdata == "") {

                    this.patientService.CheckUnmappedClinicianwithAppointments(this.userId, this.userInfo.clinicians).subscribe((cliniciandata: any) => {

                        if (cliniciandata == "") {

                            this.savePatients(this.userInfo)
                        }
                        else {
                            this.notifier.notify('error', this.translateOrgSpecific.transform("CannotMapClinicianAppointment1") +this.ClinicianLabel+this.translateOrgSpecific.transform("CannotMapClinicianAppointment2") + cliniciandata);
                        }
                    });
                }
                else {
                    this.notifier.notify('error', this.translateOrgSpecific.transform("CannotMapMessage") + clinicsdata);
                }
            });
        }
        else {
            this.savePatients(this.userInfo)

        }

    }

    savePatients(userInfo) {
        this.patientService.savePatient(userInfo).subscribe((data: any) => {
            if (data == "success") {
                this.notifier.getConfig().behaviour.autoHide = 5000;
                this.notifier.notify('success',  this.ClientLabel+this.translateOrgSpecific.transform("SaveSuccessMessage"))
                this.router.navigate(['app/patient/list']);
            }
            else if (data == "exists") {

                this.notifier.notify('error',this.translateOrgSpecific.transform("EmailAlreadyExists") );
            }


        });
    }



    initForm() {
        this.userform = this.fb.group({
            'firstName': new FormControl(this.userInfo.firstName, Validators.required),
            'lastName': new FormControl(this.userInfo.lastName, Validators.required),
            'email': new FormControl(this.userInfo.email, [Validators.required, Validators.email]),
            'phone': new FormControl(this.userInfo.phone),
            'dob': new FormControl(this.userInfo.dob),
            'age': new FormControl(this.age),
            'address1': new FormControl(this.addressInfo.address1),
            'address2': new FormControl(this.addressInfo.address2),
            'city': new FormControl(this.addressInfo.city),
            'state': new FormControl(this.addressInfo.state),
            'zip': new FormControl(this.addressInfo.zip),
            'clinics': new FormControl(this.userInfo.clinics),
            'timeZone': new FormControl(this.userInfo.timeZone),
            'clinicians': new FormControl(this.userInfo.clinicians),
        });
    }

    initDefaultForm() {
        this.userform = this.fb.group({
            'firstName': new FormControl('', Validators.required),
            'lastName': new FormControl('', Validators.required),
            'email': new FormControl('', [Validators.required, Validators.email]),
            'phone': new FormControl(''),
            'dob': new FormControl(),
            'age': new FormControl(''),
            'address1': new FormControl(''),
            'address2': new FormControl(''),
            'city': new FormControl(''),
            'state': new FormControl(''),
            'zip': new FormControl('',[Validators.maxLength(5),Validators.minLength(5)]),
            'clinics': new FormControl(''),
            'timeZone': new FormControl(''),
            'clinicians': new FormControl(''),

        });
    }
    get f() { return this.userform.controls; }

    getUserTimezone() {
        this.userService.getUserTimezone().subscribe(
            (data: any) => {
                data = Object.entries(data);
                for (let timezone of data) {
                    this.timeZoneList.push({ "fullName": timezone[0], "abbreviation": timezone[1][0] });
                }
            }
        )
    }

    onChange(param) {

        if (param.oldValue != null) {
            this.userInfo.clinicianId = null;
        }

        if (param.value.length > 0) {


            this.orgService.getMappingClinicianList(param.value).subscribe((info: any) => {
                if (info) { this.clinicianList = info; }
            });
        }
        else {
            this.clinicianList = [];
        }


    }

    onValueChange(event) {
        this.age = 0;
        if (event) {
            const today = new Date();
            const birthDate = new Date(event);
            this.age = today.getFullYear() - birthDate.getFullYear();
            const Month = today.getMonth() - birthDate.getMonth();
            if (Month < 0 || (Month === 0 && today.getDate() < birthDate.getDate())) {
                this.age--;
            }
        }
        this.userform.patchValue({
            'age': this.age
        });
    }


}
