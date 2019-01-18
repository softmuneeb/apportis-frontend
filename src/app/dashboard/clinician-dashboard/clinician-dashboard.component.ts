import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-clinician-dashboard',
  templateUrl: './clinician-dashboard.component.html',
  styleUrls: ['./clinician-dashboard.component.css']
})
export class ClinicianDashboardComponent implements OnInit {

  constructor() { }

  ngOnInit() {
    console.log("Here");
  }

}
