import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from 'src/app/user/user.service';
import { UserInfo } from 'src/app/user/UserInfo';
import { FamilyService } from '../family.service';
declare var $: any;

@Component({
  selector: 'app-family-list',
  templateUrl: './family-list.component.html',
  styleUrls: ['./family-list.component.css']
})
export class FamilyListComponent implements OnInit {
  delete_content_name: string;
  firstName = '';
  lastName = '';
  familyList: any[] = [];
  deleteConfirm = false;
  itemTobeDeleted: UserInfo;
  resendInvitationConfirm = false;
  userData: any = null;
  public noAvailFamilyList: boolean;
  public currentpage: any;
  public nameToResentInvitation: string;
  selectAll = false;
  role: string;
  invitationResendList: any[] = [];
  showResendBtn = false;
  status: string = Constants.Active;
  public inactive_curPage: any;

  constructor(private orgSpecificPipe: TranslateOrgSpecificPipe
    , private router: Router
    , private familyService: FamilyService
    , private notifier: NotifierService
    , private userService: UserService
    , private titleService: Title
  ) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.orgSpecificPipe.transform('Families') + ' | ' + this.orgSpecificPipe.transform('PageTitle'));
    this.expandCollapse();
    this.getFamilyList();
    this.getUserdetails();
  }

  getUserdetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        this.role = this.orgSpecificPipe.transform(info.roles[0]);
      }
    });
  }

  expandCollapse() {
    $(document).ready(function () {
      $('#leftslide').click(function () {
        $('#navInfo').css('width', '25%');
        $('#navInfo').css('height', '99%');
        $('#videoInfo').css('width', '75%');
        $('#leftslide').hide();
        $('#rowbody').css('display', 'block');
        $('#rowheader').css('display', 'block');
      });
      $('#rightslide').click(function () {
        $('#navInfo').css('width', '0%');
        $('#videoInfo').css('width', '100%');
        $('#leftslide').show();
        $('#rowheader').css('display', 'none');
        $('#rowbody').css('display', 'none');
      });
    });
  }

  getFamilyList() {
    this.selectAll = false;
    this.invitationResendList = [];
    this.familyService.getFamilyList(this.firstName, this.lastName, this.status).subscribe(
      (data: any) => {
        data.forEach(element => {
         
          if (element.countryCodeValue == Constants.SouthAfricaPhoneCode) {
            element.isAfricaphoneCode = true;
          }
          else {
            element.isAfricaphoneCode = false;
          }
        });



        this.familyList = data;
        this.noAvailFamilyList = this.familyList.length == 0 ? true : false;
      }
    );
  }

  addFamily() {
    this.router.navigate(['/app/family/family']);
  }

  editFamily(obj) {
    this.router.navigate(['/app/family/editFamily', obj.apportisUserId]);
  }

  delete() {
    this.familyService.deleteFamilyUser(this.itemTobeDeleted.apportisUserId).subscribe(
      (data: any) => {
        if (data.status == Constants.Success) {
          this.notifier.notify('success', this.orgSpecificPipe.transform('FamilyUserHasBeenDeleted'));
          this.getFamilyList();
        }
        this.deleteConfirm = false;
      }
    );
  }

  confirmDelete(user: UserInfo) {
    this.delete_content_name = '(' + user.firstName + ' ' + user.lastName + ') ?';
    this.deleteConfirm = true;
    this.itemTobeDeleted = user;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  resendInvitation() {
    this.resendInvitationConfirm = true;
  }

  cancelResend() {
    this.resendInvitationConfirm = false;
  }

  resend() {
    this.userService.resendMultipleInvitation(this.invitationResendList).subscribe(
      (data: any) => {
        this.familyList.forEach(element => {
          element.checked = false;
        });
        if (data.status) {
          this.notifier.notify('success', this.orgSpecificPipe.transform('InvitationResendSuccessMessage'));
        }
        this.resendInvitationConfirm = false;
        this.selectAll = false;
        this.invitationResendList = [];
      }
    );
  }

  onTabClick(tabName) {
    this.familyList = [];
    if (tabName == Constants.Active) {
      this.showResendBtn = false;
      this.status = tabName;
      this.getFamilyList();
    } else if (tabName == Constants.Inactive) {
      this.showResendBtn = true;
      this.status = tabName;
      this.getFamilyList();
    }
  }

  checkBoxClick(data) {
    let totalSelected = 0;
    this.familyList.forEach(element => {
      if (element.checked) {
        totalSelected++;
      }
    });
    this.selectAll = totalSelected === this.familyList.length;
    this.invitationResendList = this.familyList.filter(obj => obj.checked == true);
    return true;
  }

  onSelectAll() {
    this.selectAll = !this.selectAll;
    this.familyList.forEach(element => {
      element.checked = this.selectAll;
    });
    this.invitationResendList = this.familyList.filter(obj => obj.checked == true);
  }

}
