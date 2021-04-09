import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Role } from 'src/app/common';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from 'src/app/user/user.service';
import { AddReferralComponent } from '../add-referral/add-referral.component';
import { AssignReferralComponent } from '../assign-referral/assign-referral.component';
import { ReferralService } from '../referral.service';

@Component({
  selector: 'app-referral-list',
  templateUrl: './referral-list.component.html',
  styleUrls: ['./referral-list.component.css']
})

export class ReferralListComponent implements OnInit {

  referralList: any[] = [];
  app_user_role: string;
  isClinician: boolean = false;

  isOrgAdmin: boolean = false;
  noRecordLabel: string;
  public currentpage: any;
  public direct_currentpage: any;
  public assigned_CurrentPage: any;
  modalOption: NgbModalOptions = {};
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;

  constructor(
    private referralservice: ReferralService,
    private userService: UserService,
    private modalService: NgbModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService,
    private router: Router,

  ) { }

  ngOnInit(): void {
    this.userInfo();
  }

  userInfo() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.app_user_role = info.roles[0];
        this.isClinician = this.app_user_role == Role.Clinician ? true : false;
        this.isOrgAdmin = this.app_user_role == Role.OrgAdmin ? true : false;
        this.getReferralList('ReferalList');
      });
  }

  getReferralList(type: string) {
    this.referralList = [];
    this.referralservice.getReferralList(type).subscribe((info: any) => {
      if (info) {
        console.log("info", info)
        if (info == 'No referal form') {
          this.noRecordLabel = this.orgSpecificPipe.transform("NoReferalForm");
        }
        else if (info.length == 0) {
          this.noRecordLabel = this.orgSpecificPipe.transform("NoRecordsFound");
        }
        else {
          this.referralList = info;
        }
      }
    });
  }



  open() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'invitestyle';
    const dialogRef = this.modalService.open(AddReferralComponent, this.modalOption);
    // dialogRef.componentInstance.data = { participantId: this.patientId, caseId: 0 };
    dialogRef.result.then((result) => {
    });
  }

  onAssign(data) {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    const modalRef = this.modalService.open(AssignReferralComponent, this.modalOption);
    modalRef.componentInstance.data = data;
    modalRef.result.then((result) => {
      this.getReferralList('ReferalList');
    }).catch((error) => {
    });
  }

  confirmDelete(data) {
    console.log('delete')
    this.deleteConfirm = true;
    this.itemTobeDeleted = data;
  }

  delete() {console.log(this.itemTobeDeleted,'item')
    this.referralservice.deleteReferralForm(this.itemTobeDeleted.referral_id).subscribe(
      (data: any) => {
        this.getReferralList('ReferalList');
        this.notifier.notify('success', this.orgSpecificPipe.transform("ReferralFormDeletedMessage"))
        this.deleteConfirm = false;
      }
    )
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  viewReferedData(data) {
    console.log('view')
  }
  viewReferral(referralId) {
    var encryptedCode = this.userService.encryptCode(referralId);
    this.router.navigate(["/app/referrals/view/", encryptedCode]);


  }


}

