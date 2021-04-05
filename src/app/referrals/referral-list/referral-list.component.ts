import { Component, OnInit } from '@angular/core';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { AddReferralComponent } from '../add-referral/add-referral.component';
import { ReferralService } from '../referral.service';

@Component({
  selector: 'app-referral-list',
  templateUrl: './referral-list.component.html',
  styleUrls: ['./referral-list.component.css']
})

export class ReferralListComponent implements OnInit {
  referralList:any[]=[];
  constructor(
    private referralservice: ReferralService,
    ) { }

  ngOnInit(): void {
    this.getReferrallist();
    
  }



  getReferrallist(){
    this.referralservice.getreferralList().subscribe((info: any) => {

      if (info) {
   
        this.referralList = info;
      }
    });
  }

}
