import { Component, OnInit } from '@angular/core';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { AddCovidTrackingDetailsComponent } from '../add-covid-tracking-details/add-covid-tracking-details.component';
import { CovidTrackingService } from '../covid-tracking.service';

@Component({
  selector: 'app-covid-tracking-details-list',
  templateUrl: './covid-tracking-details-list.component.html',
  styleUrls: ['./covid-tracking-details-list.component.css']
})
export class CovidTrackingDetailsListComponent implements OnInit {
  searchText:any;
  usercovidDetails:any[]=[];
  modalOption: NgbModalOptions = {};

  constructor(private modalService: NgbModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private covidTrackingServices: CovidTrackingService,    
    private notifier: NotifierService) { }

  ngOnInit() {
    this.getCovidDetails();

  }
  getCovidDetails(){
    debugger
    this.covidTrackingServices.getPatientCovidTrackingList().subscribe((data: any) => {
      this.usercovidDetails = data;
      console.log("data",data)
    });
  }



  open() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size='lg';
    const modalRef = this.modalService.open(AddCovidTrackingDetailsComponent, this.modalOption);
    modalRef.result.then((result) => {
      this.getCovidDetails();

    }).catch((error) => {
      this.getCovidDetails();
    });
  }
}
