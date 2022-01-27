import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Role } from 'src/app/common';
import { UserService } from 'src/app/user/user.service';
import { TuffBagService } from '../tuff-bag.service';
import { TuffBagInfo } from '../tuffbaginfo';

@Component({
  selector: 'app-view-tuff-bag',
  templateUrl: './view-tuff-bag.component.html',
  styleUrls: ['./view-tuff-bag.component.css']
})
export class ViewTuffBagComponent implements OnInit {

  public tuffBagInfo = new TuffBagInfo;
  @Input() public id = 0;
  public showAdminColumns = false;
  constructor(public activeModal: NgbActiveModal
    , private userservice: UserService, private tuffbagServices: TuffBagService) { }

  ngOnInit(): void {
    this.GetUserdetails();

  }

  GetUserdetails() {
    this.userservice.getUserInfo().subscribe((info: any) => {
      if (info) {
        if (info.roles[0] == Role.Clinician || info.roles[0] == Role.OrgAdmin || info.roles[0] == Role.SocialWorker) {
          this.showAdminColumns = true;
        }
        else {
          this.showAdminColumns = false
        }
        this.viewDetailsById();

      }
    });

  }
  viewDetailsById() {
    this.tuffbagServices.view(this.id).subscribe(
      (data: any) => {
        this.tuffBagInfo = data;
      });
  }


}