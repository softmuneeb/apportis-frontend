import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { Role } from 'src/app/common';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { ExportService } from 'src/app/export.service';
import { UserService } from 'src/app/user/user.service';
import { AddTuffBagComponent } from '../add-tuff-bag/add-tuff-bag.component';
import { TuffBagService } from '../tuff-bag.service';
import { TuffBagFilter } from '../tuffbagfilter';
import { ViewTuffBagComponent } from '../view-tuff-bag/view-tuff-bag.component';
declare var $: any;


@Component({
  selector: 'app-tuff-bag-list',
  templateUrl: './tuff-bag-list.component.html',
  styleUrls: ['./tuff-bag-list.component.css']
})
export class TuffBagListComponent implements OnInit {

  tuffBaglist: any[] = [];
  deleteConfirm = false;
  tuffbagId: any;
  public currentpage: any;
  modalOption: NgbModalOptions = {};
  viewmodalOption: NgbModalOptions = {};
  clinicList: any[] = [];
  gradeList: any[] = [];
  public tuffBagFilterInfo = new TuffBagFilter;
  showList = false;
  adminView = false;
  StatusList: any[] = [
    { status: "All", value: "All" },
    { status: "Active", value: "false" },
    { status: "Deleted", value: "true" }];

  constructor(private orgSpecificPipe: TranslateOrgSpecificPipe
    , private datepipe: DatePipe
    , private tuffbagservices: TuffBagService
    , private notifier: NotifierService
    , private userService: UserService
    , private titleService: Title,
    private modalService: NgbModal,
    private exportService: ExportService,
  ) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.orgSpecificPipe.transform('TuffBag') + ' | ' + this.orgSpecificPipe.transform('PageTitle'));
    this.expandCollapse();
    this.getUserdetails();
    this.getTuffBagList();
  }
  expandCollapse() {

    $(document).ready(function () {
      $('#leftslide').click(function () {
        $('#navInfo').css('width', '30%');
        $('#navInfo').css('height', '99%');
        $('#videoInfo').css('width', '70%');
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

  getTuffBagList() {
    this.tuffbagservices.getTuffBagList(this.tuffBagFilterInfo).subscribe(
      (data: any) => {
        this.tuffBaglist = data;
      }
    );
  }
  getUserdetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        if (info.roles[0] == Role.Clinician || info.roles[0] == Role.OrgAdmin || info.roles[0] == Role.SocialWorker) {
          this.adminView = true;
        }
        this.GetClinicList();
      }
    });
  }



  open(id?: any) {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'invitestyle';
    const dialogRef = this.modalService.open(AddTuffBagComponent, this.modalOption);
    if (id > 0) {
      dialogRef.componentInstance.id = id;

    }

    dialogRef.result.then((result) => {

      this.getTuffBagList();

    })
      .catch((error) => {

      });
  }


  EditTuffBag(obj) {
    this.open(obj.tuffBagId);
  }

  delete() {
    this.tuffbagservices.delete(this.tuffbagId).subscribe(
      (data: any) => {
        if (data.status == Constants.Success) {
          this.notifier.notify('success', this.orgSpecificPipe.transform('TuffBagHasBeenDeleted'));
          this.getTuffBagList();
        }
        this.deleteConfirm = false;
      }
    );
  }

  confirmDelete(tuffBagId: any) {
    this.deleteConfirm = true;
    this.tuffbagId = tuffBagId;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }
  GradeList() {

    this.tuffbagservices.getStudentgradelist().subscribe(
      (data: any) => {
        data.unshift({ gradeName: 'All', gradeId: 0 });
        this.gradeList = data;
        this.showList = true;
      });


  }
  GetClinicList() {
    this.tuffbagservices.getClinicList().subscribe(
      (data: any) => {
        data.unshift({ clinicName: 'All', clinicId: 0 });
        this.clinicList = data;
        this.GradeList();


      });

  }


  view(event: any) {
    this.viewmodalOption.backdrop = 'static';
    this.viewmodalOption.keyboard = false;
    const dialogRef = this.modalService.open(ViewTuffBagComponent, this.viewmodalOption);
    dialogRef.componentInstance.id = event.tuffBagId;
    dialogRef.result.then((result) => {
    })
      .catch((error) => {

      });
  }
  filterList() {
    this.tuffBagFilterInfo.programStartDate = null;
    this.tuffBagFilterInfo.programEndDate = null;
    if (this.tuffBagFilterInfo.status == Constants.All) {
      this.tuffBagFilterInfo.status = null;

    }
    if (this.tuffBagFilterInfo.psDate != null || this.tuffBagFilterInfo.psDate != undefined) {
      this.tuffBagFilterInfo.programStartDate = this.datepipe.transform(new Date(this.tuffBagFilterInfo.psDate), 'yyyy-MM-dd');
    }
    if (this.tuffBagFilterInfo.peDate != null || this.tuffBagFilterInfo.peDate != undefined) {
      this.tuffBagFilterInfo.programEndDate = this.datepipe.transform(new Date(this.tuffBagFilterInfo.peDate), 'yyyy-MM-dd');
    }
    this.getTuffBagList();
  }

  Export(): void {
    let obj: any = {};
    const newlist: any[] = [];
    if (this.tuffBaglist) {
      for (let i = 0; i < this.tuffBaglist.length; i++) {
        obj = {
          [this.orgSpecificPipe.transform('Client')]: this.tuffBaglist[i].studentName,
          [this.orgSpecificPipe.transform('Clinic')]: this.tuffBaglist[i].schoolName,
          'Grade': this.tuffBaglist[i].grade,
          [this.orgSpecificPipe.transform('Clinician')]: this.tuffBaglist[i].counselorName,
          'Status': this.tuffBaglist[i].isDelete ? 'Deleted' : 'Active',
          'Requested By': this.tuffBaglist[i].addedBy,
          'Date Requested': this.tuffBaglist[i].addedOn,
          'Program Start Date': this.tuffBaglist[i].programStartDate,
          'Last Modified By': this.tuffBaglist[i].lastUpdatedBy,
          'Last Modified Date': this.tuffBaglist[i].lastUpdatedOn
        };
        if (this.tuffBagFilterInfo.status != 'Active' && this.tuffBagFilterInfo.status != 'false') {
          obj['Deleted By'] = this.tuffBaglist[i].deletedBy;
          obj['Deleted Date'] = this.tuffBaglist[i].deletedOn;

        }
        newlist.push(obj);
      }
      this.exportService.exportAsExcelFile(newlist, 'Tuff Bag Requests');
    }
  }

}
