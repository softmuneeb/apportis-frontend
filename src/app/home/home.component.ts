import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  isSidenavActive: boolean = false;

  constructor() { }

  ngOnInit() {
  }

  toggleSidebar(){
    this.isSidenavActive = !this.isSidenavActive;
  }

}
