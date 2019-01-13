import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-announcement-list',
  templateUrl: './announcement-list.component.html',
  styleUrls: ['./announcement-list.component.css']
})
export class AnnouncementListComponent implements OnInit {

  items: any[] = [];

  constructor() { }

  ngOnInit() {
    for (let i = 1; i < 10; i++) {
      this.items.push({ 'name': 'item' + i, 'id': i })
    }
  }

}
