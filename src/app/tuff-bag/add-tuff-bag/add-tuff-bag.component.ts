import { DatePipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from 'src/app/user/user.service';
import { TuffBagService } from '../tuff-bag.service';
import { TuffBagInfo } from '../tuffbaginfo';

@Component({
  selector: 'app-add-tuff-bag',
  templateUrl: './add-tuff-bag.component.html',
  styleUrls: ['./add-tuff-bag.component.css']
})
export class AddTuffBagComponent implements OnInit {

  constructor(public activeModal: NgbActiveModal,
    private translateOrgSpecific: TranslateOrgSpecificPipe,
    private tuffbagservices: TuffBagService,
    private notifier: NotifierService,
    private datepipe: DatePipe,
    private userService: UserService

  ) { }
  public tuffBagInfo = new TuffBagInfo;
  clinicList: any[] = [];
  clinicianList: any[] = [];
  gradeList: any[] = [];
  role: string;
  @Input() public id = 0;
  heading=this.translateOrgSpecific.transform('AddTuffBag')

  ngOnInit(): void {
    
    if (this.id > 0) {
      this.heading=this.translateOrgSpecific.transform('EditTuffBag')


    }else{
      this.heading=this.translateOrgSpecific.transform('AddTuffBag')

    }
    this.GradeList();
    this.getUserdetails();
  }

  getUserdetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        this.role = info.roles[0];
        this.GetClinicList();

      }
    });
  }

  GradeList() {
    this.tuffbagservices.getStudentgradelist().subscribe(
      (data: any) => {
        this.gradeList = data;
      });
  }
  GetClinicList() {
    this.tuffbagservices.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
        this.GetClinicianList();
      });

  }
  GetClinicianList() {
    this.tuffbagservices.GetAllClinicianListByOrgid().subscribe(
      (data: any) => {
        this.clinicianList = data;
        if (this.id > 0) {
          
          this.getTuffBagDetailsbyid(this.id);

        }

      });
  }

  getTuffBagDetailsbyid(id: any) {
    this.tuffbagservices.getTuffBagDetailsbyid(id).subscribe(
      (data: any) => {

        if (data.programStartDate != "") {
          data.psDate = new Date(data.programStartDate);
        }

        this.tuffBagInfo = data;
      });
  }
  Save() {
    if (this.tuffBagInfo.psDate != null || this.tuffBagInfo.psDate != undefined) {
      this.tuffBagInfo.programStartDate = this.datepipe.transform(new Date(this.tuffBagInfo.psDate), 'yyyy-MM-dd');
    }
    this.tuffbagservices.Save(this.tuffBagInfo).subscribe(
      (data: any) => {
        this.notifier.notify('success', this.translateOrgSpecific.transform('TuffBag') + this.translateOrgSpecific.transform('SaveSuccessMessage'));
        this.activeModal.close()


      });
  }



}
