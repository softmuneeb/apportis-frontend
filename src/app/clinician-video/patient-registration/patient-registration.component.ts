import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { UserInfo } from 'src/app/user/UserInfo';
import { PatientService } from 'src/app/patient/patient.service';
import { MatDialogRef } from '@angular/material';
import { NotifierService } from 'angular-notifier';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Constants } from 'src/app/app.constants';
import { UserService } from 'src/app/user/user.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';


@Component({
  selector: 'app-patient-registration',
  templateUrl: './patient-registration.component.html',
  styleUrls: ['./patient-registration.component.css']
})
export class PatientRegistrationComponent implements OnInit {

  
  @Output() saveclickEvent = new EventEmitter<any>();
  public appuserId: number;
  public patientRegisterform: FormGroup;
  public userInfo: UserInfo = new UserInfo();
  submitted = false;
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  constructor(private fb: FormBuilder,
    private patientService: PatientService,
    private notifier: NotifierService,
    private userService :UserService,
    private translateOrgSpecific: TranslateOrgSpecificPipe,
    public activeModal: NgbActiveModal
   ) {
    
    }

  ngOnInit() {

    this.patientRegisterform = this.fb.group({
      firstName: new FormControl(null, Validators.required),
      lastName: new FormControl(null, Validators.required),
      email: new FormControl(null, [Validators.required]),
      phone: new FormControl(null),
      address1: new FormControl(null),
      address2: new FormControl(null),
      city: new FormControl(null),
      state: new FormControl(null),
      zip: new FormControl(null),
    });
    
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
          this.appuserId = info.apportisUserId;
      }

  });
 
  }

  
  get f() { return this.patientRegisterform.controls; }

  public savePatient() {
    let f: any = this.patientRegisterform.value;
    if (this.userInfo == null)
      this.userInfo = new UserInfo();
    this.userInfo.firstName = f.firstName;
    this.userInfo.lastName = f.lastName;

    this.userInfo.address = new AddressInfo();
    this.userInfo.phone = f.phone;
    if(this.userInfo.phone != null && this.userInfo.phone != undefined){
      let ph = this.userInfo.phone;
      ph = ph.split('-').join('');
      this.userInfo.phone=ph;
  }
    this.userInfo.email = f.email;
    this.userInfo.address.address1 = this.patientRegisterform.value.address1;
    this.userInfo.address.address2 = this.patientRegisterform.value.address2;
    this.userInfo.address.city = this.patientRegisterform.value.city;
    this.userInfo.address.state = this.patientRegisterform.value.state;
    this.userInfo.address.zip = this.patientRegisterform.value.zip;
    this.userInfo.clinicians = [this.appuserId];
    this.submitted = true;

    this.patientService.saveAnonymousPatient(this.userInfo).subscribe((data: any) => {
      if (data.apportisUserId != null) {
        this.notifier.getConfig().behaviour.autoHide = 5000;
        this.notifier.notify('success', this.translateOrgSpecific.transform("ClientInfoSavedMsg"));
        this.saveclickEvent.emit(data);
        this.activeModal.close(data);

      }
      if (data.apportisUserId == null) {
        
        this.notifier.notify('error', this.translateOrgSpecific.transform("EmailAlreadyExists"));
      }
    })
  }


  onClose(){
    this.activeModal.close();
  }

  

}
