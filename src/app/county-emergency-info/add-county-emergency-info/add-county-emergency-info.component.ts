import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { FoodSheltersService } from 'src/app/food-shelters/food-shelters.service';
import { ResourcesService } from 'src/app/resources/resources.service';
import { UserService } from 'src/app/user/user.service';
import { CountyEmergencyInfoService } from '../county-emergency-info.service';
import { countyemergencyinfo } from '../countyemergencyinfo';

@Component({
  selector: 'app-add-county-emergency-info',
  templateUrl: './add-county-emergency-info.component.html',
  styleUrls: ['./add-county-emergency-info.component.css']
})
export class AddCountyEmergencyInfoComponent implements OnInit {
  @Input() public id;
  is_edit: boolean = false;
  Heading: string = this.orgSpecificPipe.transform("AddCountyEmergencyInfo");
  countyEmergencyInformation = new countyemergencyinfo;
  caseCountyList: any[] = [];
  constructor(private modalService: NgbModal,
    private router: Router,
    public activeModal: NgbActiveModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private resourceService: ResourcesService,
    private appointmentService: AppointmentService,
    private userService: UserService,
    private countyEmergencyservice: CountyEmergencyInfoService,
    private notifier: NotifierService,
  ) { }

  ngOnInit() {

    if (this.id != null) {
      this.Heading = this.orgSpecificPipe.transform("EditCountyEmergencyInfo");
      this.is_edit = true;
      this.getCaseCountyList();
    }
    else {
      this.getCaseCountyList();
    }
  }
  getCaseCountyList() {
    this.appointmentService.getCaseCountyList().subscribe(
      (data: any) => {
        this.caseCountyList = data;
        if (this.is_edit) {
          this.getdetails();
        }
      }
    )
  }


  getdetails() {
    this.countyEmergencyservice.getcountyEmergencyDetailsByid(this.id).subscribe(
      (data: any) => {
        if (data) {
          this.countyEmergencyInformation.countyId = data.countyId;
          this.countyEmergencyInformation.service = data.service;
          this.countyEmergencyInformation.description = data.description;
          this.countyEmergencyInformation.countyEmergencyId = data.countyEmergencyId;
        }
      });
  }
  saveCountyEmergencyInfo() {
    this.countyEmergencyservice.SaveCountyEmergencyInfo(this.countyEmergencyInformation).subscribe(
      (data: any) => {
        this.notifier.notify('success', this.orgSpecificPipe.transform("CountyEmergencyInfoSaved"));
        this.closeModal();
      }
    );
  }
  
  closeModal() {
    this.activeModal.close('Modal Closed');
  }

}
