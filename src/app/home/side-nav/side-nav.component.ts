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
  isVisibleMenu: boolean = false
  

  // New menu package related

  config = {
    paddingAtStart: false,
    interfaceWithRoute: true,
   // classname: 'my-custom-class',
    fontColor: '#fff',
    listBackgroundColor: 'var(--background-tertiary)',
   // backgroundColor: 'var(--background-secondary)',
    selectedListFontColor: '#fff',
    highlightOnSelect: true,
    collapseOnSelect: true,
    useDividers: false,
    rtlLayout: false
};


  ngOnInit() {
    // var $this = this;
    // $(document).ready(function () {
    //   $('.childmenu').removeClass("active");
    //   $this.isVisibleMenu = $('li.submenu').hasClass('active');
    //   if ($this.isVisibleMenu){
    //      $this.isSubmenuActive = $this.isVisibleMenu;
    //      $('.submenulink').show('fast')
    //   }
    //   else{
    //     $('.submenulink').hide(); 
    //   }
    // });
  }

  // itemClick(event: Event, children, menu) {
  //   var isSubmenu = false;
  //   var target = $(event.target);
  //   if (target.is("li.submenu.active")) {
  //     isSubmenu = true;
  //   }
  //   //remove active 
  //   $('.childmenu').removeClass("active");

  //   if (children != null && children.length > 0 && !isSubmenu) {
  //     this.isSubmenuActive = !this.isSubmenuActive;
  //     this.isVisibleMenu = $('li.submenu').hasClass('active');
  //     if (this.isVisibleMenu && !this.isSubmenuActive)
  //       $('.childmenu').addClass("active");      

  //     if (this.isSubmenuActive){
  //       $('.icon-cls').removeClass("fas fa-angle-down").addClass("fas fa-angle-up");
  //       $('.submenulink').show('fast')
  //     }
  //     else{
  //       $(".icon-cls").removeClass("fas fa-angle-up").addClass("fas fa-angle-down");
  //       $('.submenulink').hide('fast'); 
  //     }
  //   }
  //   if (isSubmenu) {
  //     this.isSubmenuActive = true;
  //     $('.childmenu').removeClass("active");
  //   }
  // }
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
