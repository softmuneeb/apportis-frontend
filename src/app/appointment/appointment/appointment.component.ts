import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../appointment.service';
import { Appointment } from '../appointment';
import {  ActivatedRoute } from '@angular/router';
import { CalendarDate } from '../../common/calendar/apportis.calendar.component';
import * as moment from 'moment';
import { MatDialog } from '@angular/material/dialog';
import { AppointmentConfirmationPopupComponent } from '../appointment-confirmation-popup/app-confirmation-popup.component';
import { AdminService } from 'src/app/user/admin.service';
import { UserService } from 'src/app/user/user.service';
import { Constants } from 'src/app/app.constants';
import { DatePipe } from '@angular/common';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { NgbModalOptions, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PatientCaseComponent } from 'src/app/common/patient-case/patient-case.component';
import { CasemanagerCasePopupComponent } from 'src/app/common/casemanager-case-popup/casemanager-case-popup.component';
import { NotifierService } from 'angular-notifier';
import { Title } from '@angular/platform-browser';
import { Role } from 'src/app/common';

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {

  public patients: any[] = [];
  public clinician: number = 0;
  public patientId: number = 0;
  public selectedDate = new Date();
  public schedules: any[] = [];
  public appointmentTypes: any[];
  public typeId: number = 0;
  public slots: any[];
  public slotSizeId: number;
  public appointmentId: number;
  public dateSaved: CalendarDate;
  public time: string;
  is_caa_edit: boolean = true;
  public participantId: number = 0;
  private dialogRef;
  clinicianlist: any = [];
  temp_slotId: number;
  //Variables for setting appointmentType on a clinic level
  clinicList: any[];
  clinicId: number = 0;
  appointmentTypeList: any[];
  role: string;
  is_client: boolean = false;
  is_admin: boolean = false;
  appUserId: any;
  clinicianName: any;
  clinicname: any[];
  is_edit: boolean = true;
  clientPlaceHolder: string;
  clinicianPlaceHolder: string;
  isCaseManagement: boolean;
  caseIdList: any;
  selectedCases: any;
  is_UniversityorSchoolOrg: boolean = false;
  isVirtual: boolean = true;
  modalOption: NgbModalOptions = {};
  heading: string = this.translateOrgSpecific.transform("NewAppointment");
  clinicLabelPlaceHolder = this.translateOrgSpecific.transform("Select") + " " + this.translateOrgSpecific.transform("Clinic");
  tempClinicId: number = 0;
  selectedClient: number = 0;
appuserdata:any;
  constructor(private appointmentService: AppointmentService
    , private route: ActivatedRoute
    , public dialog: MatDialog
    , private adminService: AdminService
    , private userService: UserService
    , public datepipe: DatePipe
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private modalService: NgbModal
    , private notifier: NotifierService
    , private titleService: Title

  ) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("Appointments") + " | "+this.translateOrgSpecific.transform("PageTitle"));
    if (this.route.snapshot.queryParams['case-id'] != null) {
      this.caseIdList = this.route.snapshot.queryParams['case-id'];
    }
    this.checkCaseManagementOrg();
    this.clientPlaceHolder = this.translateOrgSpecific.transform("Select") + " " + this.translateOrgSpecific.transform("Client");
    this.clinicianPlaceHolder = this.translateOrgSpecific.transform("Select") + " " + this.translateOrgSpecific.transform("Clinician");
    this.appointmentId = 0;
    this.time = null;
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.heading = this.translateOrgSpecific.transform("EditAppointment");
        this.appointmentId = params['id'];
        this.getUserRole();
      }
      else {
        this.is_edit = false;
        this.getUserRole();
      }
    });


  }

  checkCaseManagementOrg() {
    if (this.userService.CurrentUser) {
      if (this.userService.CurrentUser.isCaseManagement)
        this.isCaseManagement = true;
      if (this.isCaseManagement && this.caseIdList) {
        this.getSelectedCaseDetails(this.caseIdList)
      }
    }
    else {
      let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.isCaseManagement)
            this.isCaseManagement = true;
          if (this.isCaseManagement && this.caseIdList) {
            this.getSelectedCaseDetails(this.caseIdList)
          }
          userLoaded.unsubscribe();
        }
      })
    }
  }

  getSelectedCaseDetails(caseIDlist) {
    this.appointmentService.getSelectedCaseDetails(caseIDlist).subscribe((info: any) => {
      this.selectedCases = info;
      if (!this.is_client && !this.is_admin) {
        if (this.selectedCases.length > 0) {
          if (this.is_caa_edit) {

            this.participantId = this.selectedCases[0].client_id;

            this.patientChange(this.selectedCases[0].client_id)
            this.is_caa_edit = false;
          }

        }
      }
    })
  }


  getUserRole() {
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        if (info.orgType == Constants.University || info.orgType == Constants.School)
          this.is_UniversityorSchoolOrg = true;
        this.role = info.roles[0];
        this.appUserId = info.apportisUserId;
        if (this.role == Constants.Patient || this.role == Constants.Participants) {
          this.is_client = true
          this.patientId = this.appUserId;
          this.selectedClient = this.appUserId;
        }
        else if (this.role == Constants.Cliadmin) {
          this.is_admin = true
        }
        else {
          this.is_client = false
          this.clinician = this.appUserId
        }
        this.loadPatients();
      }
    );
  }

  private loadAppointment() {

    this.appointmentService.getAppointment(this.appointmentId).subscribe((info: any) => {
      if (this.isCaseManagement) {
        this.caseIdList = info.caseIdList;
        this.getSelectedCaseDetails(this.caseIdList);
      }
      this.isVirtual = info.isVirtual;

      let d = <CalendarDate>{};
      d.mDate = moment(new Date(info.appointmentDt));
      this.dateSaved = d;
      this.selectedDate = new Date(info.appointmentDt);
      this.time = info.startTime + ' - ' + info.endTime;
      if (info.patientId > 0) {

        this.patientId = info.patientId;

        this.patientChange(this.patientId)


      }
      if (info.clinicId > 0) {
        this.tempClinicId = info.clinicId;
        this.temp_slotId = info.slotId;


        this.getClinicAppointmentTypeChangeEventFunction(this.tempClinicId, info.typeId);

      }
      //  this.typeChanged();
      if (this.tempClinicId > 0) {
        this.clinicianList(info.clinicId, info.clinicianId);
      }

    });
  }

  private loadPatients() {
    if(this.is_client){
      this.getClinicList();
    }
    else{
    this.appointmentService.getPatientslookup().subscribe((patients: any) => {

      this.patients= patients.filter(obj => (obj.patientId != this.appUserId ))

      if (this.isCaseManagement && this.patients.length == 0) {
        this.notifier.notify('error', this.translateOrgSpecific.transform("ParticipantVisibilityerror"));
      }
      else {
       
          this.loadAppointmentTypes();
      }

    })
  }
  }

  private loadAppointmentTypes() {
    this.appointmentService.getAppointmentTypes().subscribe((types: any) => {
      this.appointmentTypes = types;
      this.typeChanged();
      if (this.appointmentId > 0) {
        this.loadAppointment();
      }
    })
  }

  public typeChanged() {
    let _the = this;
    setTimeout(() => {

      //if (_the.typeId && this.appointmentTypes) {
      if (_the.typeId && this.appointmentTypeList) {
        let types = this.appointmentTypeList.filter(function (item) {
          return item.typeId == _the.typeId;

        });

        if (types.length > 0) {

          this.slots = types[0].slotSizes;
          if (this.appointmentId > 0) {
            this.slotSizeId = this.temp_slotId;
            this.loadSchedules();
          }
        }
      }
    });
  }

  private getSlotSize() {
    if (this.slots) {
      let _the = this;
      let slots = this.slots.filter(function (item) {
        return item.appointmentTypeSlotId == _the.slotSizeId;
      })
      if (slots.length > 0) {
        return slots[0].slotSize;
      }
    }
    return 0;
  }

  private loadSchedules() {

    let slotSize = this.getSlotSize();
    if (slotSize > 0 && this.selectedDate) {

      let sDate = this.selectedDate.getFullYear() + '-' + (this.selectedDate.getMonth() + 1) + '-' + this.selectedDate.getDate();
      if (this.role == Constants.Clinician || this.role == Constants.CaseManager || this.role == Role.SocialWorker) {
        this.clinician = this.appUserId
      }
      if(this.role != Constants.Participants && this.role != Constants.Patient){
        this.selectedClient = this.patientId;
      }
      let selectedDt = this.datepipe.transform(this.selectedDate, 'M/d/yy');
      let slots = [];
      let today = new Date();
      today.setMinutes(today.getMinutes() + 15);
      if (sDate != undefined && slotSize != undefined && this.clinician > 0) {
        

        this.appointmentService.getAppointmentSlots(sDate, slotSize, this.clinician, this.selectedClient).subscribe((info: any) => {
          if (info) {
            for (let i = 0; i < info.slots.length; i++) {
              var sdate = selectedDt + ',' + info.slots[i].startTime;
              var dateObj = new Date(sdate);
              if (dateObj >= today) {
                slots.push(info.slots[i])
              }
            }
            this.schedules = slots;

          }
        });
      }
    }
  }

  public dateSelected(date: Date) {
    this.selectedDate = date;
    this.loadSchedules();
  }

  public slotChanged() {
    setTimeout(() => {
      this.loadSchedules();
    });
  }

  public bookNow(schedule) {
    let _the = this;
    if (this.role == Constants.Patient || this.role == Constants.Participants) {
      _the.patientId = this.appUserId;
    }

    if (_the.patientId && this.selectedDate) {
      this.appointmentService.AppointmentInfo = <Appointment>{};
      let patients = this.patients.filter(function (item) {
        return item.patientId == _the.patientId;
      });
      if(this.is_client){
        this.appointmentService.AppointmentInfo.patientName ="" ;
 
      }
      else{
        this.appointmentService.AppointmentInfo.patientName = patients[0].displayName;

      }
      this.appointmentService.AppointmentInfo.date = this.selectedDate;
      this.appointmentService.AppointmentInfo.startTime = schedule.startTime;
      this.appointmentService.AppointmentInfo.endTime = schedule.endTime;
      this.appointmentService.AppointmentInfo.patientId = _the.patientId;
      this.appointmentService.AppointmentInfo.slotSizeId = _the.slotSizeId;
      this.appointmentService.AppointmentInfo.appointmentId = this.appointmentId;
      this.appointmentService.AppointmentInfo.clinicId = this.clinicId;
      this.appointmentService.AppointmentInfo.role = this.role;
      this.appointmentService.AppointmentInfo.isvirtual = this.isVirtual;
      this.clinicname = this.clinicList.filter(obj => obj.clinicId == this.clinicId);
      this.appointmentService.AppointmentInfo.clinicianId = this.clinician;

      if (this.role == Constants.Patient || this.role == Constants.Participants || this.role == Constants.Cliadmin) {
        this.appointmentService.AppointmentInfo.clinicianId = this.clinician;
        const clinicianArray = this.clinicianlist.filter(obj => obj.clinicianId == this.clinician);
        this.clinicianName = clinicianArray[0].clinicianName
      }
      else {
        this.clinicianName = "";
      }
      

      let dialogReference = this.dialog.open(AppointmentConfirmationPopupComponent, {
        height: '300px',
        width: '600px',
        data: { isAdmin: this.is_admin, source: this.is_client, clinicName: this.clinicname[0].clinicName, clinicianName: this.clinicianName, caseIdList: this.caseIdList },
        disableClose: true
      });
      dialogReference.afterClosed().subscribe(result => {
        if (result == 'exists') {
          this.slotSizeId = null;
        }
      });
    }
  }

  // if appuser like patients
  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data.filter(obj => (obj.isClientAppointmentBook == true))
        this.loadAppointmentTypes();
      });
  }


  //event Not equal null
  getClinicAppointmentTypeChangeEventFunction(clinicId, typeId = 0) {

    this.appointmentService.getClinicAppointmentType(clinicId).subscribe(
      (data: any) => {

        this.appointmentTypeList = data;
        this.appointmentTypeList.sort((a, b) => a.typeName.localeCompare(b.typeName));
        if (typeId > 0)
          this.typeId = typeId;
        this.typeChanged();
      }
    );
  }


  //getappointmentByClinicId

  getAppointmentByClinicId() {
    this.appointmentService.getClinicAppointmentType(this.clinicId).subscribe(
      (data: any) => {
        this.appointmentTypeList = data;
        this.typeChanged();
        if (this.appointmentId > 0) {
          this.loadAppointment();
        }
      }
    );
  }



  // get clinic appoinment types
  getClinicAppointmentType(event: any) {

    this.clinician = null;
    this.slotSizeId = null;
    this.typeId = null;
    if (event.e != undefined && event.e != null) {
      this.clinicId = event.itemData.clinicId;
      this.clinicianList(event.itemData.clinicId, 0);
      this.getClinicAppointmentTypeChangeEventFunction(event.itemData.clinicId);
    }
    else {
      this.getAppointmentByClinicId();
    }
  }

  //get clinician list
  clinicianList(clinicId, clinicianId) {
    
    if (this.role == Constants.Patient || this.role == Constants.Participants) {    // set patient id for client create appoinments)
      this.patientId = 0;
    }
    if ((clinicId != null && clinicId != undefined) && (this.patientId != null && this.patientId != undefined)) {
      this.appointmentService.getClinicianList(clinicId, this.patientId).subscribe((data: any) => {
     
        if (this.is_client) {
           this.clinicianlist = data.filter(obj => obj.isClientAppointmentBook == true && obj.clinicianId != this.appUserId  )
          //this.clinicianlist = data;
        }
        else {
          this.clinicianlist= data.filter(obj => (obj.clinicianId != this.patientId ))
     

        }
        if (clinicianId > 0) {
          this.clinician = clinicianId;
          this.loadSchedules();
        }
      });
    }
  }

  // client change event
  patientChange(pid) {
    this.clinician = null;
    this.slotSizeId = null;
    this.typeId = null;
    this.patientId = pid;
    this.clinicId = null;
    this.adminService.getClinicListByUserId(pid).subscribe(
      (data: any) => {
        if (this.role == Constants.Patient || this.role == Constants.Participants) {
          this.clinicList = data.filter(obj => (obj.isClientAppointmentBook == true))
        }
        else {
          this.clinicList = data;
        }
        if (this.is_edit) {
          this.loadAppointmentTypes();
          this.is_edit = false;
        }
        if(this.tempClinicId>0)
        this.clinicId = this.tempClinicId;
        this.clinicianList( this.clinicId, 0);
      });
  }

  changeReason() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg'
    if (this.is_client) {
      const dialogRef = this.modalService.open(PatientCaseComponent, this.modalOption);
      dialogRef.componentInstance.appointmentId = this.appointmentId;
      dialogRef.componentInstance.caseIds = this.caseIdList;
      dialogRef.result.then((result) => {
        if (result) {
          this.caseIdList = result;
        }
        this.getSelectedCaseDetails(this.caseIdList);
      });
    }
    else {
      const dialogRef = this.modalService.open(CasemanagerCasePopupComponent, this.modalOption);
      dialogRef.componentInstance.data = { appointmentId: this.appointmentId, caseIds: this.caseIdList, participantId: this.participantId };

      dialogRef.result.then((result) => {
        if (result) {
          this.caseIdList = result;
        }
        this.getSelectedCaseDetails(this.caseIdList);
      });
    }
  }

  onClinicianChange() {
    this.slotChanged();
  }
}
