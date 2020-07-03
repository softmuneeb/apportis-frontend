import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PatientService } from '../patient.service';
import { UserInfo } from 'src/app/user/UserInfo';
import { isEmpty } from 'rxjs/operators';
import { UserService } from 'src/app/user/user.service';
import { Constants } from 'src/app/app.constants';

@Component({
  selector: 'app-patient-note',
  templateUrl: './patient-note.component.html',
  styleUrls: ['./patient-note.component.css']
})
export class PatientNoteComponent implements OnInit {

  public patientNote: any = [];
  public userInfo: UserInfo = new UserInfo();

  public emptyNote: boolean = false;
  ClientLabel: string = Constants.Client;

  constructor(
    private route: ActivatedRoute
    , private patientService: PatientService
   
  , private userService: UserService) { }

  ngOnInit() {
    this.patientService.getPatient(this.route.snapshot.params['id']).subscribe(
      (info: any) => {
        this.userInfo = info;
      }
    )

    if (this.route.snapshot.params) {
      this.patientService.getPatientNoteByPatientId(this.route.snapshot.params['id']).subscribe(
        (note: any) => {
          this.patientNote = note;
        }
      );
    }
    this.getOrgisCAAorNot();



  }

  public getOrgisCAAorNot() {

    if (this.userService.CurrentUser) {

      if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
        this.ClientLabel = Constants.Participants;
      }
    }
    else {
      let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.orgName == Constants.LancasterFairfieldCAA) {
            this.ClientLabel = Constants.Participants;
          }
          userLoaded.unsubscribe();
        }
      })
    }
  }


  checkEmptyNote() {
    if (this.patientNote.length == 0 || this.patientNote == null || this.patientNote == undefined) {
      return true;
    }
    return false;
  }

}
