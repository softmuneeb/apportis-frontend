import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PatientService } from '../patient.service';
import { UserInfo } from 'src/app/user/UserInfo';
import { isEmpty } from 'rxjs/operators';

@Component({
  selector: 'app-patient-note',
  templateUrl: './patient-note.component.html',
  styleUrls: ['./patient-note.component.css']
})
export class PatientNoteComponent implements OnInit {

  public displayedColumns: string[] = ['client', 'clinician', 'appointmentDate', 'note'];

  public patientNote: any = [];
  public userInfo: UserInfo = new UserInfo();

  public emptyNote: boolean = false;

  constructor(
    private route: ActivatedRoute
    , private patientService: PatientService
  ) { }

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
  }

  checkEmptyNote() {
    if (this.patientNote.length == 0 || this.patientNote == null || this.patientNote == undefined) {
      return true;
    }
    return false;
  }

}
