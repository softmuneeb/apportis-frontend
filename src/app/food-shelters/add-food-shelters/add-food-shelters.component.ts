import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { ResourcesService } from 'src/app/resources/resources.service';
import { UserService } from 'src/app/user/user.service';
import { agencyinfo } from '../agencyinfo';
import { FoodSheltersService } from '../food-shelters.service';

@Component({
  selector: 'app-add-food-shelters',
  templateUrl: './add-food-shelters.component.html',
  styleUrls: ['./add-food-shelters.component.css']
})
export class AddFoodSheltersComponent implements OnInit {
  @Input() public id;
  is_edit: boolean = false;
  Heading: string = this.orgSpecificPipe.transform("AddFoodandShelter");
  foodshelterinformation = new agencyinfo;
  agencyTypeList: any[] = [];
  caseCountyList: any[] = [];
  stateList: any[] = [];
  constructor(private modalService: NgbModal,
    private router: Router,
    public activeModal: NgbActiveModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private resourceService: ResourcesService,
    private appointmentService: AppointmentService,
    private userService: UserService,
    private foodShelterServices: FoodSheltersService,
    private notifier: NotifierService,
  ) { }

  ngOnInit() {
    if (this.id != null) {
      this.Heading = this.orgSpecificPipe.transform("EditFoodandShelter");
      this.is_edit = true;
      this.initilize();
    }
    else {
      this.initilize();
    }
  }
  initilize() {
    this.getAgencytypes();
    this.getStateList();
    this.getCaseCountyList();
  }
  getCaseCountyList() {
    this.appointmentService.getCaseCountyList().subscribe(
      (data: any) => {
        this.caseCountyList = data;
        this.getDetails();
      }
    )
  }
  getAgencytypes() {
    this.resourceService.getagencyTypelist().subscribe(
      (data: any) => {
        this.agencyTypeList = data;
      }
    );
  }
  getStateList() {
    this.userService.getStateList().subscribe((result: any) => {
      this.stateList = result;
      const OhioStatedetails = result.find(ele => ele.name == Constants.StateOhio);
      this.foodshelterinformation.stateId = OhioStatedetails.stateId;
    });
  }
  saveAgency() {
    this.foodShelterServices.SaveFoodAndShelters(this.foodshelterinformation).subscribe(
      (data: any) => {
        this.notifier.notify('success', this.orgSpecificPipe.transform("FoodAndShelterSaved"));
        this.closeModal();
      }
    );
  }
  closeModal() {
    this.activeModal.close('Modal Closed');
  }

  getDetails() {
    if (this.is_edit) {
      this.foodShelterServices.getAgencyDetailsByid(this.id).subscribe(
        (data: any) => {
          if (data) {
            this.foodshelterinformation.agencyId = data.agencyId;
            this.foodshelterinformation.agencyName = data.agencyName;
            this.foodshelterinformation.address = data.address;
            this.foodshelterinformation.address2 = data.address2;
            this.foodshelterinformation.city = data.city;
            this.foodshelterinformation.stateId = data.stateId;
            this.foodshelterinformation.countyId = data.countyId;
            this.foodshelterinformation.zip = data.zip;
            this.foodshelterinformation.phoneNumber = data.phoneNumber;
            this.foodshelterinformation.websiteUrl = data.websiteUrl;
            this.foodshelterinformation.eligibility = data.eligibility;
            this.foodshelterinformation.hours = data.hours;
            this.foodshelterinformation.service = data.service;
            this.foodshelterinformation.agencyTypeId = data.agencyTypeId;
          }
        }
      );
    }
  }

}
