import { DatePipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { PatientService } from 'src/app/patient/patient.service';
import { CovidTrackingService } from '../covid-tracking.service';
import { covidtrackinginfo } from '../covidtrackinginfo';

@Component({
  selector: 'app-add-covid-tracking-details',
  templateUrl: './add-covid-tracking-details.component.html',
  styleUrls: ['./add-covid-tracking-details.component.css']
})
export class AddCovidTrackingDetailsComponent implements OnInit {
  @Input() public id;
  @Input() public editclientId;
  is_edit: boolean = false;
  Heading: string = this.orgSpecificPipe.transform("COVIDvaccination");
  patientlist: any[] = [];
  vaccineTypeList: any[] = [];
  covidtrackingInformations = new covidtrackinginfo;
  minDateSecondVaccinecompleteddate: Date;

  isalreadyhavecovid: boolean = false;
  vaccinadded: boolean = false;

  constructor(
    public activeModal: NgbActiveModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private covidTrackingServices: CovidTrackingService,
    private patientService: PatientService,
    private datepipe: DatePipe,
  ) { }
  ngOnInit() {
    this.covidtrackingInformations.isAlreadyHaveCovid = false;


    this.getVaccintypelist();

    if (this.id != null) {
      this.is_edit = true;
      this.getpatientlist();

    }
    else {
      this.getpatientlist();

    }
  }
  getpatientlist() {
    this.covidTrackingServices.getPatientListforCovidTracking(this.editclientId).subscribe((data: any) => {
      this.patientlist = data;
      data.forEach(element => {
        if (element.displayName.length > 50) {
          element.displayName = element.displayName.substring(0, 50);
        }
        if (this.id > 0) {
          this.GetCovidtrackingdetailsbyid();
        }
      });
    });
  }
  GetCovidtrackingdetailsbyid() {
    this.covidTrackingServices.getCovidTrackingdetails(this.id).subscribe((data: any) => {
      if (data) {
        this.covidtrackingInformations.patientId = data.patientId;
        this.covidtrackingInformations.covidTrackingId = data.covidTrackingId;
        this.covidtrackingInformations.isAlreadyHaveCovid = data.isAlreadyHaveCovid ? true : false;
        if (!data.isAlreadyHaveCovid) {
          this.covidtrackingInformations.typeOfVacine = data.typeOfVacine > 0 ? data.typeOfVacine : undefined;
          if (data.firstShotCompletedDate != undefined && data.firstShotCompletedDate != null && data.firstShotCompletedDate != "")
            this.covidtrackingInformations.fiCoDate = new Date(data.firstShotCompletedDate);
          if (data.secondShotDate != undefined && data.secondShotDate != null && data.secondShotDate != "")
            this.covidtrackingInformations.seDate = new Date(data.secondShotDate);
          if (data.secondShotCompletedDate != undefined && data.secondShotCompletedDate != null && data.secondShotCompletedDate != "")
            this.covidtrackingInformations.seCoDate = new Date(data.secondShotCompletedDate);

        }
        else {
          this.isalreadyhavecovid = true;
        }

      }
    });
  }
  getVaccintypelist() {
    this.covidTrackingServices.getvaccinTypeList().subscribe((data: any) => {
      this.vaccineTypeList = data;
    });

  }
  onChange(event) {
    this.isalreadyhavecovid = event;
  }
  saveCovidTrackingInfo() {
    if (this.covidtrackingInformations.fiCoDate != null || this.covidtrackingInformations.fiCoDate != undefined)
      this.covidtrackingInformations.firstShotCompletedDate = this.datepipe.transform(new Date(this.covidtrackingInformations.fiCoDate), 'yyyy-MM-dd');
    if (this.covidtrackingInformations.seDate != null || this.covidtrackingInformations.seDate != undefined)
      this.covidtrackingInformations.secondShotDate = this.datepipe.transform(new Date(this.covidtrackingInformations.seDate), 'yyyy-MM-dd');
    if (this.covidtrackingInformations.seCoDate != null || this.covidtrackingInformations.seCoDate != undefined)
      this.covidtrackingInformations.secondShotCompletedDate = this.datepipe.transform(new Date(this.covidtrackingInformations.seCoDate), 'yyyy-MM-dd');

    this.covidTrackingServices.savePatientCovidTrackingdetails(this.covidtrackingInformations).subscribe((data: any) => {
      this.closeModal();
    });
  }


  closeModal() {
    this.activeModal.close('Modal Closed');
  }
  changeFirstvaccinDate(event: Date) {
    if (event != null) {
      this.covidtrackingInformations.seDate = new Date();
      this.covidtrackingInformations.seDate.setDate(event.getDate() + 28);
    }
    else {
      this.covidtrackingInformations.seDate = undefined;
    }

  }

}
