import { Component, OnInit } from '@angular/core';
import { Routes, RouterModule, Router } from '@angular/router';
import { WaitingRoomService } from '../waiting-room.service';
@Component({
  selector: 'app-patient-waiting-list',
  templateUrl: './patient-waiting-list.component.html',
  styleUrls: ['./patient-waiting-list.component.css']
})
export class PatientWaitingListComponent implements OnInit {

  patientList:any[] = [
    {pid: 1, appoinmentdate: '15/05/2020', name: 'patient1 ', Status: 'In-Queue' ,Address:'Ohio'},
    {pid: 4, appoinmentdate: '15/05/2020', name: 'patient2 ', Status: 'Completed',Address:'Texas' },
    {pid: 5, appoinmentdate: '15/05/2020', name: 'patient3 ', Status: 'In-Progress',Address:'abd' },
    {pid: 2, appoinmentdate: '15/05/2020', name: 'patient4 ', Status: 'In-Queue' ,Address:'Texas'},
    {pid: 3, appoinmentdate: '15/05/2020', name: 'patient5 ', Status: 'In-Queue' ,Address:'Newyork'},
  ];
pattients_in_queue:number
pattients_in_completed: number;
pattients_in_progress: number;
  In_queue_patients: any[];
 

  constructor(private router: Router,
    private waitingroomservice: WaitingRoomService ) { }

  ngOnInit() {
  this.In_queue_patients= this.patientList.filter(obj => obj.Status == 'In-Queue');
    this.pattients_in_queue = this.patientList.filter(obj => obj.Status == 'In-Queue').length;
    this.pattients_in_completed = this.patientList.filter(obj => obj.Status == 'Completed').length;
    this.pattients_in_progress = this.patientList.filter(obj => obj.Status == 'In-Progress').length;

    this.getpatientList();
  }
  getpatientList(){
    this.waitingroomservice.getpatientList().subscribe((list: any) => {
      // if (list) {
      //   this.patientList = list;
      // }
    });
  }
  connect(pList){

  }


}
