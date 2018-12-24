import { Component, OnInit } from '@angular/core';
import { UserService } from '../user/user.service';

@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.css']
})
export class ScheduleComponent implements OnInit {

  public schedules = [];

  constructor(private userService: UserService) { }

  ngOnInit() {
    this.schedules.push({ 'startDt': '12/01/2018', 'endDt': '02/28/2019' });
    this.schedules.push({ 'startDt': '03/01/2019', 'endDt': '05/31/2019' });
    this.schedules.push({ 'startDt': '06/01/2019', 'endDt': '08/31/2020' });
  }

  public deleteSchedule(schedule) {

  }
}
