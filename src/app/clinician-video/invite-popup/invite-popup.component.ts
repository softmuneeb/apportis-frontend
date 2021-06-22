import { Component, OnInit, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { PatientService } from 'src/app/patient/patient.service';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { InviteInfo } from './InviteInfo';

@Component({
  selector: 'app-invite-popup',
  templateUrl: './invite-popup.component.html',
  styleUrls: ['./invite-popup.component.css']
})
export class InvitePopupComponent implements OnInit {
  @Input() public data;
  sessionId: any;
  name: any;
  email: any;
  s_id: any;
  uniqueId: any;
  invitedclientslist: any = [];
  valueAvailaabel = false;
  inviteinfo: InviteInfo = new InviteInfo();
  inviteForm: FormGroup;

  constructor(public activeModal: NgbActiveModal,
    public patientService: PatientService,
    private notifier: NotifierService,
    private translateOrgSpecific: TranslateOrgSpecificPipe,
    private fb: FormBuilder

  ) { }

  ngOnInit() {
    if (this.data) {
      this.sessionId = this.data.sessionId;
    }
    this.s_id = this.data.s_id;
    if (this.data.uniqueId != undefined) {
      this.uniqueId = this.data.uniqueId;
    } else {
      this.uniqueId = 0;
    }
    this.getInvitedPatientsList();
    // Formbuilder Init Form
    this.inviteForm = this.fb.group({
      'name': new FormControl(this.inviteinfo.name, [Validators.required]),
      'email': new FormControl(this.inviteinfo.email, [Validators.required, Validators.email]),
    });
  }

  get f() { return this.inviteForm.controls; }

  getInvitedPatientsList() {
    this.patientService.listOfInvitedClients(this.s_id).subscribe((data: any) => {
      if (data) {
        this.invitedclientslist = data;
        if (this.invitedclientslist.length > 0) {
          this.valueAvailaabel = true;
        }
      }
    });
  }

  invite() {
    // this.inviteinfo;
    if ((this.email == undefined || this.email == null || this.email == '') && (this.name == undefined || this.name == null || this.name == '')) {
      this.notifier.notify('error', this.translateOrgSpecific.transform('PleaseEnterEmailAndName'));
    } else if (this.email == undefined || this.email == null || this.email == '') {
      this.notifier.notify('error', this.translateOrgSpecific.transform('PleaseEnterValidEmailMsg'));
    } else if (this.name == undefined || this.name == null || this.name == '') {
      this.notifier.notify('error', this.translateOrgSpecific.transform('PleaseEnterNameMsg'));
    } else {
      const appt: any = {};
      appt.Name = this.name;
      appt.Email = this.email;
      appt.SessionId = this.sessionId;
      appt.UniqueId = this.uniqueId;
      appt.s_id = this.s_id;
      this.patientService.sendInvitation(appt).subscribe((data: any) => {
        if (data) {
          this.getInvitedPatientsList();
          this.name = undefined;
          this.email = undefined;
        }
      });
    }
  }

  onClose() {
    this.activeModal.close();
  }
}
