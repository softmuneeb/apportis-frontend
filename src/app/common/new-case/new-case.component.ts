import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { NewCase } from './new-case';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-new-case',
  templateUrl: './new-case.component.html',
  styleUrls: ['./new-case.component.css']
})
export class NewCaseComponent implements OnInit {

  public currentlyClickedCardIndex: number;
  public array: any[] = [];
  public caseList: any[] = [];
  public county: number = 0;
  caseCountyList: any[];
  selectedCases: any[]=[];
  newCase = new NewCase();

  constructor(public activeModal: NgbActiveModal
    , private appointmentService: AppointmentService
    , private notifier: NotifierService,) { }

  ngOnInit() {
    this.getCaseList();
    this.getCaseCountyList();
  }

  //closePopup
  closeModal() {
    this.activeModal.close('Modal Closed');
  }


  getCaseList(){
    this.appointmentService.getCaseList().subscribe(
      (data: any) => {
        this.caseList = data;
      }
    )
  }

  getCaseCountyList(){
    this.appointmentService.getCaseCountyList().subscribe(
      (data: any) => {
        this.caseCountyList = data;
      }
    )
  }



  cardClick(data){
    //Card select or not(color change)
    const index = this.caseList.indexOf(data);
    this.caseList[index].isHighlight=!this.caseList[index].isHighlight;
  
    // Return Selected array
    const array_index = this.selectedCases.indexOf(data);
    const found = this.selectedCases.find(ele => ele.issueCategoryId == data.issueCategoryId);
    if (found) {
      this.selectedCases.splice(array_index, 1);
    }
    else {
      this.selectedCases.push(data)
    }
  }

  onSubmit(){
    let selected: any[]=[];
    this.selectedCases.forEach(element => {
      selected.push(element.issueCategoryId)
  });
    this.newCase.issueCategoryList = selected;
    this.newCase.county_id = this.county;
    this.appointmentService.saveNewCase(this.newCase).subscribe(
      (data: any) => {
        if(data.status){
          this.notifier.notify('error', 'Case(s) for ' + data.status +' already exists');
        }
        else{
          this.notifier.notify('success', 'Case(s) saved successfully');
          this.closeModal();
        }
      }
    )
  }



}
