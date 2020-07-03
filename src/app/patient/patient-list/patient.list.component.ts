import { Component, OnInit } from '@angular/core';
import { PatientService } from '../patient.service';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/user/admin.service';
import { UserService } from 'src/app/user/user.service';
import { UserInfo } from 'src/app/user/UserInfo';
import { NotifierService } from 'angular-notifier';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClinicianPopupComponent } from 'src/app/common/clinician-popup/clinician-popup.component';
import { Constants } from 'src/app/app.constants';
import { constants } from 'os';
import { Role } from 'src/app/common';


@Component({
  selector: 'app-patient.list',
  templateUrl: './patient.list.component.html',
  styleUrls: ['./patient.list.component.css']
})
export class PatientListComponent implements OnInit {
  public clinicList: any[] = null;
  public patients: any[];
  public patientName: string = '';
  public clinicId: number = 0;
  public patientNote: any = [];

  //Check and item for delete
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;

  appUserdata: any = [];
  role: string;
  resendInvitationConfirm: boolean = false;
  patientData: any = null;
  userData: UserInfo = new UserInfo();
  isCAA: boolean = false;
  ClientLabel: string = Constants.Client;
  ClinicianLabel:string = Constants.Clinician;

  constructor(
    private adminService: AdminService
    , private patientService: PatientService
    , private router: Router
    , private notifier: NotifierService
    , private modalService: NgbModal
    , private userService: UserService) { }

  ngOnInit(): void {
    debugger;
    this.getUserdetails();
    this.loadClinics();
    this.loadPatients();
    this.getOrgisCAAorNot();



  }

  public getOrgisCAAorNot() {

    if (this.userService.CurrentUser) {

      if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
        this.ClientLabel = Constants.Participants;
        this.ClinicianLabel = Constants.CaseManager;


      }
    }
    else {
      let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
            this.ClientLabel = Constants.Participants;
            this.ClinicianLabel = Constants.CaseManager;

          }
          userLoaded.unsubscribe();
        }
      })
    }
  }


  public patientNameChanged() {
    this.loadPatients();
  }

  private loadPatients() {
    this.patientService.getPatients(this.patientName, this.clinicId).subscribe((data: any) => {
      this.patients = data;
    });
  }

  public clinicChanged() {
    setTimeout(() => {
      this.loadPatients();
    });
  }

  public editUser(element) {
    this.router.navigate(['/app/patient/info', element.patientId]);
  }
  loadClinics() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
      }
    )
  }

  openNote(element) {
    this.patientService.getPatientNoteByPatientId(element.patientId).subscribe(
      (note: any) => {
        this.patientNote = note;
        if (this.patientNote.length > 0) {
          this.patientNote.forEach(element => {
            var temp = new Date(element.appointmentDate).toLocaleString("en-US")
            element.appointmentDate = new Date(temp + ' UTC');
          });
        }
        const dialogRef = this.modalService.open(ClinicianPopupComponent, { size: 'lg', windowClass: 'modalstyle' });
        dialogRef.componentInstance.patientNote = this.patientNote;
      });
    //  this.router.navigate(['/app/patient/note', element.patientId]);
  }

  delete() {
    this.patientService.deletePatient(this.itemTobeDeleted.patientId).subscribe(
      (data: any) => {
        if (data.status == Constants.Success) {

          this.loadPatients();
          this.notifier.notify('success', this.ClientLabel +' information has been deleted')
        }
        else if (data.status == Constants.Exists) {
          this.notifier.notify('error', 'You can not delete this user , since the user is associated with existing appointment(s)!')

        }
        else if (data.status == Constants.CheckedIn) {
          this.notifier.notify('error', 'You can not delete this user , since the user is already checked in waiting room!')

        }
        this.deleteConfirm = false;
      }
    )
  }

  confirmDelete(patient) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = patient;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  getUserdetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        this.appUserdata = info;
        this.role = info.roles[0];
      }
    });
  }

  resendInvitation(data) {
    this.resendInvitationConfirm = true;
    this.patientData = data;
  }

  cancelResend() {
    this.resendInvitationConfirm = false;
  }

  resend() {
    this.userData.apportisUserId = this.patientData.patientId;
    this.userData.firstName = this.patientData.firstName;
    this.userData.email = this.patientData.email;
    this.userService.resendInvitation(this.userData).subscribe(
      (data: any) => {
        this.loadPatients();
        if (data.status) {
          this.notifier.notify('success', 'Invitation has been resend')
        }
        this.resendInvitationConfirm = false;
      }
    )
  }
}