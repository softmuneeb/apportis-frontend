import { Component, OnInit, ViewChild } from '@angular/core';
import { AdminService } from 'src/app/user/admin.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { AnnouncementService } from '../announcement.service';
import { AnnouncementInfo } from '../announcementInfo';
import { NotifierService } from 'angular-notifier';
import { DatePipe } from '@angular/common';
import { Constants } from 'src/app/app.constants';
import { UserService } from 'src/app/user/user.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { OrgService } from 'src/app/organization/org.service';
import { ResourcesService } from 'src/app/resources/resources.service';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-edit-annoucement',
  templateUrl: './edit-annoucement.component.html',
  styleUrls: ['./edit-annoucement.component.css'],
})
export class EditAnnoucementComponent implements OnInit {

  startDateTimeString: string = '';
  endDateTimeString: string = '';
  header: any = this.translateOrgSpecific.transform('NewAnnouncement');
  clinicList: ClinicInfo[] = [];
  announcementInfo: AnnouncementInfo = new AnnouncementInfo();
  announcementTarget: any[] = [];
  is_university = false;
  anouncementId = 0;

  constructor(private announcementService: AnnouncementService,
    private adminService: AdminService, private router: Router, private titleService: Title,
    private route: ActivatedRoute, private notifier: NotifierService, private userService: UserService,
    public datepipe: DatePipe, private translateOrgSpecific: TranslateOrgSpecificPipe,
    private orgService: OrgService, private resourceService: ResourcesService
  ) { }

  ngOnInit() {
    // set title
    this.titleService.setTitle(this.translateOrgSpecific.transform('Announcements') + ' | ' + this.translateOrgSpecific.transform('PageTitle'));
    this.announcementInfo.announcementText = '';

    // Set default start datetime to now and end datetime to one day later
    const now = new Date();
    const endDate = new Date(now);
    endDate.setDate(endDate.getDate() + 1);
    
    // Format for datetime-local input (YYYY-MM-DDTHH:MM)
    this.startDateTimeString = this.formatDateTimeLocal(now);
    this.endDateTimeString = this.formatDateTimeLocal(endDate);
    
    this.route.params.subscribe(param => {
      if (param['id']) {
        this.anouncementId = param['id'];
        this.header = this.translateOrgSpecific.transform('EditAnnouncement');
      }
    });
    this.getOrgType();
  }

  private formatDateTimeLocal(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  getTargetList() {
    this.resourceService.getTargetList().subscribe((list: any) => {
      if (list) {
        list.forEach(element => {
          element.value = this.translateOrgSpecific.transform(element.value);
        });
        this.announcementTarget = list;
        this.announcementTarget.sort((a, b) => a.value.localeCompare(b.value));
      }
      this.getClinicList();
    });
  }

  getOrgType() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        if (data.organizationType == Constants.University || data.organizationType == Constants.School) {
          this.is_university = true;
        } else {
          this.is_university = false;
        }
        this.getTargetList();
      });
  }

  saveAnnoucement() {
    // Parse datetime-local strings directly to Date objects
    const startDateTime = new Date(this.startDateTimeString);
    const endDateTime = new Date(this.endDateTimeString);

    if (startDateTime >= endDateTime) {
      this.notifier.notify('error', this.translateOrgSpecific.transform('EndDateValidationMessage'));
    } else {
      if (this.announcementInfo.clinicsNotinAppuser != undefined && this.announcementInfo.clinicsNotinAppuser.length > 0) {
        this.announcementInfo.clinicsNotinAppuser.forEach(element => {
          this.announcementInfo.clinics.push(element);
        });
      }
      // Format as ISO string to include time information
      this.announcementInfo.startDate = this.datepipe.transform(startDateTime, 'yyyy-MM-ddTHH:mm:ss');
      this.announcementInfo.endDate = this.datepipe.transform(endDateTime, 'yyyy-MM-ddTHH:mm:ss');
      this.announcementService.createAnnouncement(this.announcementInfo).subscribe(
        (data: any) => {
          this.router.navigate(['/app/announcement']);
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('success', this.translateOrgSpecific.transform('AnnouncementCreatedMessage'));
        }
      );
    }
  }

  getAnnouncement(id: number) {
    this.announcementService.getAnnouncement(id).subscribe(
      (data: any) => {
        this.announcementInfo.announcementId = data.announcementId;
        this.announcementInfo.announcementText = data.announcementText;
        this.announcementInfo.title = data.title;
        this.announcementInfo.targetType = data.targetType;
        this.announcementInfo.startDate = data.startDate;
        
        // Parse start and end dates and format for datetime-local inputs
        const startDate = new Date(data.startDate);
        const endDate = new Date(data.endDate);
        
        this.startDateTimeString = this.formatDateTimeLocal(startDate);
        this.endDateTimeString = this.formatDateTimeLocal(endDate);
        
        this.announcementInfo.clinics = data.clinics;
        this.announcementInfo.clinicsNotinAppuser = data.clinicsNotinAppuser;
      }
    );
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
        if (this.anouncementId > 0) {
          this.getAnnouncement(this.anouncementId);
        }
      }
    );
  }
}
