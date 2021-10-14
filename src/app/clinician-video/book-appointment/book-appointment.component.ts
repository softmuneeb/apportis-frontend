import { Component, OnInit, Input } from '@angular/core';
import { CalendarDate } from 'src/app/common/calendar/apportis.calendar.component';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { PatientService } from 'src/app/patient/patient.service';
import * as moment from 'moment';
import { AdminService } from 'src/app/user/admin.service';
import { NotifierService } from 'angular-notifier';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Constants } from 'src/app/app.constants';
@Component({
  selector: 'app-book-appointment',
  templateUrl: './book-appointment.component.html',
  styleUrls: ['./book-appointment.component.css']
})
export class BookAppointmentComponent implements OnInit {
  @Input() public data;
  clinicLabelPlaceHolder = this.translateOrgSpecific.transform('Select') + ' ' + this.translateOrgSpecific.transform('Clinic');
  patientDetails: any;
  public appointmentTypes: any[];
  public appointmentId: number;
  public typeId = 0;
  appointmentTypeList: any[];
  public slots: any[];
  public dateSaved: CalendarDate;
  public selectedDate = new Date();
  public time: string;
  clinicList: any[];
  clinicId: number;
  public patientId: number;
  public slotSizeId: number;
  public schedules: any[] = [];
  selectedTime: any;
  viewConfirm = false;
  savedata: any;
  isVirtual = true;
  is_UniversityorSchoolOrg = false;
  editStartTime: any;
  editEndTime: any;

  constructor(
    // @Inject(MAT_DIALOG_DATA) public data: any,
    public patientService: PatientService,
    private appointmentService: AppointmentService,
    private adminService: AdminService,
    // public dialogRef: MatDialogRef<BookAppointmentComponent>,
    private notifier: NotifierService,
    public activeModal: NgbActiveModal,
    private datepipe: DatePipe,
    private translateOrgSpecific: TranslateOrgSpecificPipe
  ) { }

  ngOnInit() {
    this.appointmentId = this.data.appointment_id ? this.data.appointment_id : 0;
    this.patientId = this.data.patient_id > 0 ? this.data.patient_id : 0;
    this.getClinicList();
    this.getPatientDetails();
    this.loadAppointmentTypes();
  }

  getPatientDetails() {
    const date = this.datepipe.transform(new Date(), 'yyyy-MM-ddTHH:mm');
    this.patientService.getPatientInfo(this.data.patient_id, date, 0).subscribe((patientinfo: any) => {
      if (patientinfo.orgType == Constants.University || patientinfo.orgType == Constants.School || patientinfo.orgType == Constants.SchoolDistrict) {
        this.is_UniversityorSchoolOrg = true;
      }
      this.patientDetails = patientinfo;
    });
  }

  private loadAppointment() {
    this.appointmentService.getAppointment(this.appointmentId).subscribe((info: any) => {
      this.isVirtual = info.isVirtual;
      const d = <CalendarDate>{};
      d.mDate = moment(new Date(info.appointmentDt));
      this.dateSaved = d;
      this.selectedDate = new Date(info.appointmentDt);
      if (info.startTime) {
        this.editStartTime = info.startTime;
      }
      this.editEndTime = info.endTime;
      this.time = info.startTime + ' - ' + info.endTime;
      this.clinicId = info.clinicId;
      this.appointmentService.getClinicAppointmentType(info.clinicId).subscribe(
        (data: any) => {
          this.appointmentTypeList = data;
          this.typeId = info.typeId;
          this.typeChanged();
          this.slotSizeId = info.slotId;
          this.loadSchedules();
        });
      this.patientId = info.patientId;
      this.isVirtual = info.isVirtual;
    });
  }

  private loadAppointmentTypes() {
    this.appointmentService.getAppointmentTypes().subscribe((types: any) => {
      this.appointmentTypes = types;
      this.typeChanged();
      if (this.appointmentId > 0) {
        this.loadAppointment();
      }
    });
  }

  public typeChanged() {
    const _the = this;
    setTimeout(() => {
      if (_the.typeId && this.appointmentTypeList) {
        const types = this.appointmentTypeList.filter(function (item) {
          return item.typeId == _the.typeId;
        });
        if (types.length > 0) {
          this.slots = types[0].slotSizes;
        }
      }
    });
  }

  private getSlotSize() {
    if (this.slots) {
      const _the = this;
      const slots = this.slots.filter(function (item) {
        return item.appointmentTypeSlotId == _the.slotSizeId;
      });
      if (slots.length > 0) {
        return slots[0].slotSize;
      }
    }
    return 0;
  }

  private loadSchedules() {
    const clinicianid = 0;
    const slotSize = this.getSlotSize();
    if (slotSize > 0 && this.selectedDate) {
      const sDate = this.selectedDate.getFullYear() + '-' + (this.selectedDate.getMonth() + 1) + '-' + this.selectedDate.getDate();
      this.appointmentService.getAppointmentSlots(sDate, slotSize, clinicianid, this.patientId).subscribe((info: any) => {
        const selectedDt = this.datepipe.transform(this.selectedDate, 'M/d/yy');
        const slots = [];
        const today = new Date();
        today.setMinutes(today.getMinutes() + 15);
        for (let i = 0; i < info.slots.length; i++) {
          const sdate = selectedDt + ',' + info.slots[i].startTime;
          const dateObj = new Date(sdate);
          if (dateObj >= today) {
            slots.push(info.slots[i]);
          }
        }
        this.schedules = slots;
        this.schedules.forEach(element => {
          element.isSelect = false;
        });
      });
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


  getClinicList() {
    this.adminService.getClinicListByUserId(this.data.patient_id).subscribe(
      (data: any) => {
        this.clinicList = data;
        this.loadAppointmentTypes();
      });
  }

  getClinicAppointmentType(event: any) {
    if (event.e != undefined && event.e != null) {
      this.appointmentService.getClinicAppointmentType(event.itemData.clinicId).subscribe(
        (data: any) => {
          this.appointmentTypeList = data;
          this.typeChanged();
          if (this.appointmentId > 0) {
            this.loadAppointment();
          }
        });
    } else {
      this.appointmentService.getClinicAppointmentType(this.clinicId).subscribe(
        (data: any) => {
          this.appointmentTypeList = data;
          this.typeChanged();
          if (this.appointmentId > 0) {
            this.loadAppointment();
          }
        });
    }
  }

  onTimingSelect(schedule) {
    schedule.isSelect = true;
    this.savedata = schedule;
    this.viewConfirm = true;
    this.time = schedule.startTime + ' to ' + schedule.endTime;
    this.schedules.forEach(x => {
      if (x.startTime != schedule.startTime && x.endTime != schedule.endTime) {
        x.isSelect = false;
      }
    });
  }

  onConfirm() {
    const _the = this;
    const appt: any = {};
    // appt.description = this.description;
    appt.slotId = _the.slotSizeId;
    appt.patientId = this.data.patient_id;
    if (this.savedata) {
      appt.startTime = this.savedata.startTime;
      appt.endTime = this.savedata.endTime;
    } else {
      appt.startTime = this.editStartTime;
      appt.endTime = this.editEndTime;
    }
    appt.appointmentId = this.appointmentId;
    appt.clinicId = this.clinicId;
    const date = this.selectedDate;
    appt.appointmentDt = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate();
    appt.isVirtual = this.isVirtual;
    this.appointmentService.createAppointment(appt).subscribe((data) => {
      this.notifier.getConfig().behaviour.autoHide = 5000;
      this.notifier.notify('success', this.translateOrgSpecific.transform('AppointmentHasBeenSavedMsg'));
      this.activeModal.close();
    });
  }

  onClose() {
    this.activeModal.close();
  }

}
