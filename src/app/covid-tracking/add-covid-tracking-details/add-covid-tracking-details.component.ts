import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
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

  Heading: string = this.orgSpecificPipe.transform("COVIDvaccination");
  patientlist: any[] = [];
  vaccineTypeList: any[] = [];
  public patientName: string = '';
  public clinicId: number = 0;
  covidtrackingInformations = new covidtrackinginfo;
  minDateSecondVaccine: Date;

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
    console.log("s", Date());
    this.getpatientlist();
    this.getVaccintypelist();
  }
  getpatientlist() {
    this.patientService.getPatients(this.patientName, this.clinicId).subscribe((data: any) => {
      this.patientlist = data;
      data.forEach(element => {
        if (element.displayName.length > 50) {
          element.displayName = element.displayName.substring(0, 50);
        }

      });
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

      this.covidTrackingServices.savePatientCovidTrackingdetails( this.covidtrackingInformations).subscribe((data: any) => {
      });
  }
  VaccinChange(){
    this.vaccinadded  =true;
   }
}
