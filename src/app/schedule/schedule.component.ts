import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Constants } from '../app.constants';
import { TranslateOrgSpecificPipe } from '../common/pipes/translate-org-specific.pipe';

@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.css']
})
export class ScheduleComponent implements OnInit {

  constructor(private translateOrgSpecific: TranslateOrgSpecificPipe
    , private titleService: Title) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.translateOrgSpecific.transform('Availability') + ' | '
              + this.translateOrgSpecific.transform('PageTitle'));
  }

}
