import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { Role } from 'src/app/common';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { AssignReferralComponent } from 'src/app/referrals/assign-referral/assign-referral.component';
import { ReferralService } from 'src/app/referrals/referral.service';
import { UserService } from 'src/app/user/user.service';
import { AddIntermediateReferralFormComponent } from '../add-intermediate-referral-form/add-intermediate-referral-form.component';

@Component({
  selector: 'app-intermediate-list',
  templateUrl: './intermediate-referral-form-list.component.html',
  styleUrls: ['./intermediate-referral-form-list.component.css']
})
export class IntermediateReferralFormListComponent implements OnInit {

  referralList: any[] = [];
  app_user_role: string;
  isClinician = false;
  searchText: any;
  isOrgAdmin = false;
  noRecordLabel: string;
  public currentpage: any;
  public direct_currentpage: any;
  public assigned_CurrentPage: any;
  modalOption: NgbModalOptions = {};
  deleteConfirm = false;
  itemTobeDeleted: any;

  constructor(
    private referralservice: ReferralService,
    private userService: UserService,
    private modalService: NgbModal,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService,
    private router: Router,
    private titleService: Title
  ) { }

  ngOnInit(): void {
    // set title
    this.titleService.setTitle(this.orgSpecificPipe.transform('ReferralForm') + ' | ' + this.orgSpecificPipe.transform('PageTitle'));
    this.userInfo();
  }

  userInfo() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        this.app_user_role = info.roles[0];
        this.isClinician = this.app_user_role == Role.Clinician ? true : false;
        this.isOrgAdmin = this.app_user_role == Role.OrgAdmin ? true : false;
        this.getReferralList(this.isClinician ? Constants.AssignedReferal : 'ReferalList');
      });
  }

  getReferralList(type: string) {
    this.searchText = '';
    this.referralList = [];
    this.referralservice.getReferralList(type, Constants.ReferralGrade4to5IssueCategory).subscribe((info: any) => {
      if (info) {
        if (info == 'No referal form') {
          this.noRecordLabel = this.orgSpecificPipe.transform('NoReferalForm');
        } else if (info.length == 0) {
          this.noRecordLabel = this.orgSpecificPipe.transform('NoRecordsFound');
        } else {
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
    const dialogRef = this.modalService.open(AddIntermediateReferralFormComponent, this.modalOption);
    dialogRef.result.then((result) => {
      if (result != 'Closed') {
        this.getReferralList(this.isClinician ? Constants.AssignedReferal : 'ReferalList');
      }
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
    this.deleteConfirm = true;
    this.itemTobeDeleted = data;
  }

  delete() {
    this.referralservice.deleteReferralForm(this.itemTobeDeleted.referral_id).subscribe(
      (data: any) => {
        this.getReferralList('ReferalList');
        this.notifier.notify('success', this.orgSpecificPipe.transform('ReferralFormDeletedMessage'));
        this.deleteConfirm = false;
      }
    );
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  viewReferral(referralId) {
    this.router.navigate(['/app/grade-4-5/view/', referralId]);
  }



}
