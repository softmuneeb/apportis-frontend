import { Component, OnInit, HostListener, Output, EventEmitter, Input } from '@angular/core';
declare var $: any;
@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css']
})
export class SideNavComponent implements OnInit {

  @Input('menuItems') menuItems;

  @Output() toggleSidebar: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }
  isSubmenuActive: boolean = false;
  ngOnInit() {
    var $this=this;
    $(document).ready(function () {
      $('.childmenu').removeClass("active");
      var isVisible=$('li.submenu').hasClass('active');
      if(isVisible)
        $this.isSubmenuActive = isVisible;
    });
  }

  itemClick(event: Event, children, menu) {
    var isSubmenu = false;
    var target = $(event.target);
    if (target.is("li.submenu.active")) {
      isSubmenu = true;
    }
    if (children != null && children.length > 0 && !isSubmenu) {
      this.isSubmenuActive = !this.isSubmenuActive;
      if(this.isSubmenuActive)
        $('.icon-cls').removeClass("fas fa-angle-down").addClass("fas fa-angle-up");
        else
        $(".icon-cls").removeClass("fas fa-angle-up").addClass("fas fa-angle-down");
    }
    if (isSubmenu)
      this.isSubmenuActive = true;
  }
  // If window window width is less than 992px toggle the sidebar after every click on the menuitem.
  @HostListener('click', ['$event'])
  onClick(e) {
    if (e.target.className == "menuItem active" || e.target.className == "menuItem") {
      if (window.screen.width < 992) {
        this.toggleSidebar.emit();
      }
    }
  }

}
