import { Component, OnInit, HostListener, Output, EventEmitter, Input } from '@angular/core';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css']
})
export class SideNavComponent implements OnInit {

  @Input('menuItems') menuItems;

  @Output() toggleSidebar: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }

  ngOnInit() {
  }

  // If window window width is less than 992px toggle the sidebar after every click on the menuitem.
  @HostListener('click', ['$event'])
  onClick(e) {
    console.log(e);
    if (e.target.className == "menuItem active" || e.target.className == "menuItem") {
      if (window.screen.width < 992) {
        this.toggleSidebar.emit();
      }
    }
  }

}
