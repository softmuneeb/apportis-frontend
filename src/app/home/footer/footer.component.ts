import { Component, OnInit } from '@angular/core';
import { OrgService } from 'src/app/organization/org.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  footerlogoList: any[] = [];
  imageObject: any[] = [];

  constructor(   private orgService: OrgService
    ) { }

  ngOnInit() {
    this.getSponsorLogoList();
  }
  imageClickHandler(event, x) {
    let url = this.footerlogoList.filter(obj => (obj.sponsorLogoUrl == x.image));
    //this.userService.gaEventEmitter("sponsor_logo_click","sponsor logo","sponsor logo","click",url[0].websiteUrl,this.orgName);
    window.open(url[0].websiteUrl, "_blank");
  }
  getSponsorLogoList() {
    this.orgService.getSponsorLogoList().subscribe((info: any) => {
      this.footerlogoList = info;
      info.forEach(element => {
        this.imageObject.push({ image: element.sponsorLogoUrl, thumbImage: element.sponsorLogoUrl })
      });
    });
  }
}
