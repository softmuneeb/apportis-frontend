import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { ResourcesService } from 'src/app/resources/resources.service';
import { AddFoodSheltersComponent } from '../add-food-shelters/add-food-shelters.component';
import { FoodSheltersService } from '../food-shelters.service';

@Component({
  selector: 'app-food-shelters-list',
  templateUrl: './food-shelters-list.component.html',
  styleUrls: ['./food-shelters-list.component.css']
})
export class FoodSheltersListComponent implements OnInit {

  public currentpage: any;

  constructor(private router: Router, private resourceService: ResourcesService,
    private foodShelterServices: FoodSheltersService,
    private modalService: NgbModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService,
    private titleService: Title) { }

  delete_content_name: string;
  countyId: number = 0;
  agencyType: number = 0;
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;
  foodandshelterList: any[] = [];
  modalOption: NgbModalOptions = {};
  searchText: any;

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.orgSpecificPipe.transform("FoodandShelters") + " | "+this.orgSpecificPipe.transform("PageTitle"));
    this.getFoodandShelterDetails();
  }

  getFoodandShelterDetails() {

    this.resourceService.getFoodandShelterDetails(this.countyId, this.agencyType, true).subscribe(
      (data: any) => {
        this.foodandshelterList = data;

      });
  }


  delete() {
    this.foodShelterServices.deleteFoodShelterAgency(this.itemTobeDeleted.agencyId).subscribe(
      (data: any) => {
        this.getFoodandShelterDetails();

        this.notifier.notify('success', this.orgSpecificPipe.transform("FoodAndShelterAgencyDeleted"))

        this.deleteConfirm = false;
      });
  }
  confirmDelete(deleteData) {
    this.delete_content_name = "(" + deleteData.agencyName + ") ";
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }
  cancelDelete() {
    this.deleteConfirm = false;
  }
  open(id?) {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg'

    const modalRef = this.modalService.open(AddFoodSheltersComponent, this.modalOption);
    modalRef.componentInstance.id = id;
    modalRef.result.then((result) => {
      this.getFoodandShelterDetails();

    }).catch((error) => {
      this.getFoodandShelterDetails();
    });
  }
  editFoodAndShelter(id) {
    this.deleteConfirm = false;

    this.open(id);
  }

}
