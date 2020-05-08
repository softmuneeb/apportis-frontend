import { Component, OnInit, Input, AfterViewInit } from '@angular/core';
import { AnnouncementInfo } from 'src/app/announcement/announcementInfo';

declare var $: any;

@Component({
  selector: 'app-announcement-display',
  templateUrl: './announcement-display.component.html',
  styleUrls: ['./announcement-display.component.css']
})
export class AnnouncementDisplayComponent implements OnInit, AfterViewInit {

  @Input()
  announcementText: string;
  @Input()
  announcementTitle: string;
  @Input()
  announcementId: string;
  @Input()
  startdate: any;

  announcementBodyId: string;

  constructor() { }

  ngOnInit() {
    this.announcementBodyId = 'A' + this.announcementId;
    this.expandCollapse();
  }

  ngAfterViewInit() {
    this.createElementFromHTML(this.announcementText);
  }

  createElementFromHTML(htmlString) {
    var template = document.createElement('template');
    htmlString = htmlString.trim();
    template.innerHTML = htmlString;
    var childNodes = Array.from(template.content.childNodes);
    for (let node of childNodes) {
      document.getElementById(this.announcementBodyId).appendChild(node);
    }
  }
  expandCollapse() {
    $(document).ready(function () {
      // Toggle plus minus icon on show hide of collapse element
      $(".collapse").on('show.bs.collapse', function () {
        $(this).prev(".card-header").find(".fa").removeClass("fa-plus").addClass("fa-minus");
      }).on('hide.bs.collapse', function () {
        $(this).prev(".card-header").find(".fa").removeClass("fa-minus").addClass("fa-plus");
      });
      // Add minus icon for collapse element which is open by default
      $(".collapse.show").each(function () {
        $(this).prev(".card-header").find(".fa").addClass("fa-minus").removeClass("fa-plus");
      });
    })
  }
}
