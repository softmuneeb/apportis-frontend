import { Component, OnInit, HostListener, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css']
})
export class SideNavComponent implements OnInit {

  menuItems: any[] = [
    {icon: 'fa-home', menu: 'Home', route: '/app/dashboard'},
    {icon: 'fa-map-marker', menu: 'Clinics', route: '/app/clinics'},
    {icon: 'fa-users', menu: 'Users', route: '/app/users'},
    {icon: 'fa-users', menu: 'Patients', route: '/app/patients'},
    {icon: 'fa-cogs', menu: 'Settings', route: '/app/settings'}
  ];

  @Output() toggleSidebar: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }

  ngOnInit() {
  }

  // Set menu items dynamically based on the role
  setMenuItems(role: string){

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
