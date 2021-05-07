import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { UserInfo } from 'src/app/user/UserInfo';
import { UserService } from 'src/app/user/user.service';
import { OrgService } from 'src/app/organization/org.service';
import { ThemeService } from 'src/app/theme/theme.service';
import { PatientService } from 'src/app/patient/patient.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { countUpTimerConfigModel, CountupTimerService, timerTexts } from 'ngx-timer';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MatDialog } from '@angular/material/dialog';
import { ClinicianPopupComponent } from '../../common/clinician-popup/clinician-popup.component';
import { PatientRegistrationComponent } from '../patient-registration/patient-registration.component';
import { BookAppointmentComponent } from '../book-appointment/book-appointment.component';
import { NotifierService } from 'angular-notifier';
import { CommonTokboxViewerComponent } from 'src/app/common/common-tokbox/common-tokbox-viewer/common-tokbox-viewer.component';
import { InvitePopupComponent } from '../invite-popup/invite-popup.component';
import { DatePipe } from '@angular/common';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Constants } from 'src/app/app.constants';
import { Title } from '@angular/platform-browser';
declare var $: any;

@Component({
  selector: 'app-clinician',
  templateUrl: './clinician.component.html',
  styleUrls: ['./clinician.component.css']
})

export class ClinicianComponent implements OnInit {

  closeResult: string;
  userInfo: UserInfo = new UserInfo();
  username: string;
  role: string;
  profileImageUrl: any;
  orgLogoImageUrl: string;
  anonymous: string = this.translateOrgSpecific.transform("Anonymous");
  iscollaspe: boolean = true;
  mode = new FormControl('over');
  county: string = "";
  zipcode: string = "";
  patientId: number;
  sessionId: string;
  s_id: number;
  waitingRoomId: number;
  patientTitle: string;
  name: string;
  locationdetails: any;
  patientdetails: any;
  timerConfig: countUpTimerConfigModel;
  isleftslide: boolean;
  isrightslide: boolean;
  filternotes: any = [];
  patientNote: any = [];
  appointmentDt: any = null;
  notes: string = "";
  uniqueId: string;
  toeditNotes = "";
  secretCode = "";
  enableEdit: boolean = false;
  isReadonly: boolean = false;
  invitation: string;
  ClientLabel: string = this.translateOrgSpecific.transform("Client");
  ClinicianLabel: string = this.translateOrgSpecific.transform("Clinician");
  isNotesEmpty: boolean = true;
  @ViewChild('videocall') videocall: CommonTokboxViewerComponent;
  isCaseManagement: boolean = true;
  showLinks: boolean = false;
  is_schoolorUniversity: boolean = false;

  constructor(private userService: UserService,
    private modalService: NgbModal,
    private orgService: OrgService,
    private themeService: ThemeService,
    private patientService: PatientService,
    private route: ActivatedRoute,
    private router: Router,
    private apportisService: ApportisHubService,
    private countupTimerService: CountupTimerService,
    public dialog: MatDialog,
    private notifier: NotifierService,
    private apportisHubservice: ApportisHubService,
    private datepipe: DatePipe,
    private titleService: Title,
    private translateOrgSpecific: TranslateOrgSpecificPipe) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("Video") + " | "+this.translateOrgSpecific.transform("PageTitle"));
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info.orgType == Constants.University || info.orgType == Constants.School){
        this.is_schoolorUniversity=true;
      }

      this.username = info.firstName + ' ' + info.lastName;
      if (info.isCaseManagement) {
        this.isCaseManagement = true;
      }
      else {
        this.isCaseManagement = false;
      }
      this.expandCollapse();
      if (this.username.length > 35) {
        this.username = this.username.substring(0, 35);
      }
      this.role = info.roles[0];

      this.profileImageUrl = info.profileImageUrl;
      this.userService.CurrentUser = info;
    });
    this.getOrganizationDetails();
    this.themeService.orgLogoImageUrl.subscribe(logo => {
      this.orgLogoImageUrl = logo;
    });
    this.route.params.subscribe(params => {
      if (params['sessionId']) {

        /// update user connection - status
        this.userService.updateUserConnection().subscribe((info: any) => {
        });
        if (params['name'] != 'undefined' && params['name'] != undefined) {
          this.name = params['name'];
        }
        else {
          this.name = "";
        }

        if (params['s_id'] != 'undefined' && params['s_id'] != undefined && params['s_id'] != 0) {
          this.s_id = params['s_id']

          //set db sessionId into 
          this.userService.setSessionStorageItem(this.s_id.toString(), "SessionId");
        } else {
          this.s_id = 0;

        }

        if (params['secretCode'] != 'undefined' && params['secretCode'] != undefined) {
          if (params['uniqueId'] != 'undefined' && params['uniqueId'] != undefined) {
            this.patientService.sendSecretCode(params['secretCode'], params['uniqueId']).subscribe(x => {
            })
          }
          this.secretCode = params['secretCode']
        }
        this.sessionId = params['sessionId'];
        if (params['uniqueId'] != 'undefined' && params['uniqueId'] != undefined) {
          this.uniqueId = params['uniqueId']
        }
        if (params['waiting_room_id'] != 'undefined' && params['waiting_room_id'] != undefined) {
          this.waitingRoomId = params['waiting_room_id']
        } else {
          this.waitingRoomId = 0;
        }

        if (params['appointmentId'] != 'undefined' && params['appointmentId'] != undefined) {
          this.userService.appointmentId = params['appointmentId']
        } else {
          this.userService.appointmentId = 0;
        }

        if (params['zipcode'] != 'undefined' && params['zipcode'] != undefined && params['patientId'] != 'undefined' && params['patientId'] != undefined) {

          this.zipcode = params['zipcode'];
          this.patientId = params['patientId'];
        }
        if (params['county'] != 'undefined' && params['county'] != undefined) {
          this.county = params['county'];
        } else {
          this.county = "";
        }

        if (params['patientId'] != 'undefined' && params['patientId'] != undefined) {
          if (this.patientId == 0) {
            this.patientTitle = this.translateOrgSpecific.transform("AnonymousPatient");
          }
          else {
            this.patientId = params['patientId'];

            var date = this.datepipe.transform(new Date(), 'yyyy-MM-ddTHH:mm')
            var appointmentId = this.userService.appointmentId ? this.userService.appointmentId : 0;
            this.patientService.getPatientInfo(this.patientId, date, appointmentId).subscribe((patientinfo: any) => {
              this.patientTitle = patientinfo.displayName;
              this.patientdetails = patientinfo;
              this.appointmentDt = patientinfo.appointmentDt;
              this.expandCollapse();
            });
          }
        }
        if (params['zipcode'] != 'undefined' && params['zipcode'] != undefined) {
          this.patientService.getUserContactInfo(this.zipcode, this.county).subscribe((info: any) => {
            this.locationdetails = info;
          })
        }
        this.patientService.getPatientNote(this.s_id).subscribe(
          (note: any) => {
            this.getNotes(note);
          }
        );
let connected:any;
         connected = this.apportisHubservice.connected.subscribe((status) => {
          if (status && this.apportisHubservice.connection) {
            this.apportisHubservice.connection.on('patientConfirm', (zipcode: any, county: any, sessionId: any) => {
              if (county != 'undefined' && county != undefined && county != null) {
                this.county = county;
              } else {
                this.county = "";
              }
              this.s_id = sessionId;
              //set db sessionId into 
              this.userService.setSessionStorageItem(this.s_id.toString(), "SessionId");

              this.patientService.getPatientNote(this.s_id).subscribe(
                (note: any) => {
                  this.getNotes(note);
                }
              );
              ///getlocation
              if (zipcode != 'undefined' && zipcode != undefined && zipcode != null) {
                this.zipcode = zipcode
                this.patientService.getUserContactInfo(this.zipcode, this.county).subscribe((info: any) => {
                  this.locationdetails = info;
                })
              }

            });
          }
        });

      }
      else {
        this.router.navigate(['/app/dashboard']);
      }

    });

    this.timerConfig = new countUpTimerConfigModel();
    this.timerConfig.timerClass = 'timer_class';
    this.timerConfig.timerTexts = new timerTexts();
    this.timerConfig.timerTexts.hourText = ":";
    this.timerConfig.timerTexts.minuteText = ":";
    this.timerConfig.timerTexts.secondsText = " ";
    this.stopTimer();
    this.countupTimerService.startTimer();
    this.expandCollapse();

  }


  getOrganizationDetails() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        if (data.orgLogoUrl != null && data.orgLogoUrl != undefined && data.orgLogoUrl != '') {
          this.themeService.orgLogoImageUrl.next(data.orgLogoUrl);
          this.orgLogoImageUrl = this.themeService.orgLogoImageUrl.value;
        }
        else {
          //setting this as a default image for now. We will need to replace University_Hospital with a generic placeholder image if the organization doesn't have a logo.
          this.themeService.orgLogoImageUrl.next('../../assets/logo.png')
          this.orgLogoImageUrl = this.themeService.orgLogoImageUrl.value;
        }
      }
    )
  }

  signOut() {
    this.stopTimer();
    this.userService.deleteActiveLogin(this.userService.CurrentUser.userId);
    this.apportisService.closeConenction();
    this.userService.CurrentUser = null;
    localStorage.clear();
  }


  stopTimer = () => {
    this.countupTimerService.stopTimer();
  }

  expandCollapse() {
    $(document).ready(function () {
      // Toggle plus minus icon on show hide of collapse element
      $(".collapse").on('show.bs.collapse', function () {
        $(this).prev(".card-header").find(".fa").removeClass("fa-plus").addClass("fa-minus");
      }).on('hide.bs.collapse', function () {
        $(this).prev(".card-header").find(".fa").removeClass("fa-minus").addClass("fa-plus");
      });
      // Add minus icon for collapse element which is open by default
      $(".collapse.show").each(function () {
        $(this).prev(".card-header").find(".fa").addClass("fa-minus").removeClass("fa-plus");
      });

      $('#leftslide1').click(function () {
        $("#videoInfo").css("width", "75%");
        $("#navInfo").css("width", "25%");
        $('#leftslide1').hide();
        $(".timer-alignment").css("float", "right");
        $("#navInfo").css("display", "block")
      });
      $('#rightslide1').click(function () {
        $("#navInfo").css("width", "0");
        $("#videoInfo").css("width", "100%");
        $(".timer-alignment").css("float", "left");

        $('#leftslide1').show();
      });


    });
  }

  openModelNotes() {
    const dialogRef = this.modalService.open(ClinicianPopupComponent);
    dialogRef.componentInstance.patientNote = this.patientNote;

  }

  saveNotes() {
    this.toeditNotes = this.notes;
    if (this.s_id == 0) {
      var sessionId = this.userService.getSessionStorageItem("SessionId");
      if (sessionId != "" && sessionId != null && sessionId != undefined)
        this.s_id = Number(sessionId);
    }
    var notesdetails = {
      sessionID: this.s_id,
      notes: this.notes,
      createUserId: 0,
      createdTs: "",
      updateUserId: 0,
      updatedTs: ""
    }

    if (!this.enableEdit) {
      this.patientService.insertNotes(notesdetails).subscribe((res: any) => {
        this.enableEdit = true;
        this.isReadonly = true;
        this.isNotesEmpty = true;
        this.notes = "";
        this.patientService.getPatientNote(this.s_id).subscribe(
          (note: any) => {
            this.getNotes(note);
          }
        );

      })
    }
    else {
      this.patientService.updateNotes(notesdetails).subscribe((res: any) => {
        this.isReadonly = true;
        this.enableEdit = true;
        this.isNotesEmpty = true;
        this.notes = "";

        this.patientService.getPatientNote(this.s_id).subscribe(
          (note: any) => {
            this.getNotes(note);
          }
        );

      })
    }

  }

  editNotes() {
    this.isReadonly = false;
    this.isNotesEmpty = false;
    this.notes = this.toeditNotes;
  }

  onRegister(): void {
    const modalRef = this.modalService.open(PatientRegistrationComponent);
    modalRef.result.then((result) => {
      if (result) {
        this.patientId = result.apportisUserId;
        var date = this.datepipe.transform(new Date(), 'yyyy-MM-ddTHH:mm')
        this.patientService.getPatientInfo(this.patientId, date, 0).subscribe((patientinfo: any) => {
          this.patientTitle = patientinfo.displayName;
          this.patientdetails = patientinfo;
          this.appointmentDt = patientinfo.appointmentDt;
        });
        //update patientid
        var details = {
          secretCode: this.secretCode,
          patientId: this.patientId
        }
        this.patientService.updateNotesAfterRegister(details).subscribe((res: any) => {
          this.patientService.getPatientNote(this.s_id).subscribe(
            (note: any) => {
              this.getNotes(note);
            }
          );

        })
      }
    })
  }

  onBookAppointment() {
    const dialogRef = this.modalService.open(BookAppointmentComponent, { size: 'lg', windowClass: 'modalstyle' });
    dialogRef.componentInstance.data = { patient_id: this.patientId, appointment_id: this.patientdetails.appointmentId };
    dialogRef.result.then((result) => {
      var date = this.datepipe.transform(new Date(), 'yyyy-MM-ddTHH:mm')
      var appointmentId = this.userService.appointmentId ? this.userService.appointmentId : 0;
      this.patientService.getPatientInfo(this.patientId, date, appointmentId).subscribe((patientinfo: any) => {
        this.patientTitle = patientinfo.displayName;
        this.patientdetails = patientinfo;
        this.appointmentDt = patientinfo.appointmentDt;
      });
    })

  }

  invitepopup() {
    if (this.s_id == 0) {
      var sessionId = this.userService.getSessionStorageItem("SessionId");
      if (sessionId != "" && sessionId != null && sessionId != undefined)
        this.s_id = Number(sessionId);
    }
    if (this.s_id) {
      const dialogRef = this.modalService.open(InvitePopupComponent, { size: 'lg', windowClass: 'invitestyle' });
      dialogRef.componentInstance.data = { sessionId: this.sessionId, s_id: this.s_id, uniqueId: this.uniqueId };
      dialogRef.result.then((result) => {
      });
    }
    else {
      this.notifier.notify('error', this.translateOrgSpecific.transform("InviteNotPossible"));
    }
  }



  infoclick() {
    this.videocall.flexlayout();
  }

  getNotes(notes) {
    this.patientNote = notes;
    if (this.patientNote.length > 0) {
      this.patientNote.forEach(element => {
        var temp = new Date(element.appointmentDate).toLocaleString("en-US")
        element.appointmentDate = new Date(temp + ' UTC');
      });
    }
    this.filternotes = this.patientNote.slice(0, 2);
  }

  textAreaEmpty() {
    if (this.notes.trim() == '') {
      this.isNotesEmpty = true;
    }
    else {
      this.isNotesEmpty = false;
    }
  }


  onCallConnect(event) {
    this.showLinks = event == true ? true : false;
  }



}


// /ADDnote and view note methods currently not using , 
 // AddNote() {
  // var appoinmentId=  this.userService.appointmentId ? this.userService.appointmentId : 0;
  //   const notedialogRef = this.modalService.open(AddNotePopupComponent, { size: 'lg', windowClass: 'invitestyle' });
  //   notedialogRef.componentInstance.data = { patient_id: this.patientId, appointment_id: appoinmentId, waitingRoomId: this.waitingRoomId, s_id: this.s_id, };
  //   notedialogRef.result.then((result) => {

  //   });
  // }
  // ViewNote() {
  //   this.patientService.caseNotebyParticipant(this.patientId).subscribe(
  //     (note: any) => {
  //       if (note) {

  //         this.patientNote = note;
  //         console.log(this.patientNote)
  //         if (this.patientNote.length > 0) {
  //           this.patientNote.forEach(element => {
  //             element.notesArray.forEach(obj => {
  //               var temp = new Date(obj.noteDate).toLocaleString("en-US")
  //               obj.noteDate = new Date(temp + ' UTC');

  //             });
  //           });

  //         }


  //         const ViewNotedialogRef = this.modalService.open(ClinicianPopupComponent, { size: 'lg', windowClass: 'modalstyle' });
  //         ViewNotedialogRef.componentInstance.patientNote = this.patientNote;
  //       }
  //     });
  // }