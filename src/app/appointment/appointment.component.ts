import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {

  dateForm: FormGroup;
  title: string;

  displayedColumns: string[] = ['Date', "Start Time", "End Time", "Action"];
  dataSource = [
    {date: "11/30/2018", start: "12:30 PM", end: "01:30 PM", action: "Select" },
  ]

  durations = [
    {value: '1', viewValue: '1 hour'},
    {value: '2', viewValue: '2 hours'},
    {value: '3', viewValue: '3 hours'}
  ];

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.dateForm = this.fb.group({
      'title': new FormControl(this.title, [Validators.required]),
    })
  }

}
