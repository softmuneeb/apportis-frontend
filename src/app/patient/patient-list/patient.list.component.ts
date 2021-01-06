import { Component, OnInit ,ChangeDetectorRef } from '@angular/core';
import { PatientService } from '../patient.service';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/user/admin.service';
import { UserService } from 'src/app/user/user.service';
import { UserInfo } from 'src/app/user/UserInfo';
import { NotifierService } from 'angular-notifier';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClinicianPopupComponent } from 'src/app/common/clinician-popup/clinician-popup.component';
import { Constants } from 'src/app/app.constants';
import { constants } from 'os';
import { Role } from 'src/app/common';
import { DatePipe } from '@angular/common';
import { ExportService } from 'src/app/export.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
declare var $: any;

@Component({
  selector: 'app-patient.list',
  templateUrl: './patient.list.component.html',
  styleUrls: ['./patient.list.component.css']
})
export class PatientListComponent implements OnInit {
  delete_content_name:string;
  public clinicList: any[] = [];
  public patients: any[]=[];
  public patientName: string = '';
  public clinicId: number = 0;
  public patientNote: any = [];
  public currentpage: any;
  layout;
  clTimeout;

  //Check and item for delete
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;

  appUserdata: any = [];
  role: string;
  resendInvitationConfirm: boolean = false;
  patientData: any = null;
  userData: UserInfo = new UserInfo();
  isCAA: boolean = false;
  ClientLabel: string = this.translateOrgSpecific.transform("Client");
  ClinicianLabel: string = this.translateOrgSpecific.transform("Clinician");
  isCaseManagement: boolean = false;
  constructor(
    private adminService: AdminService
    , private patientService: PatientService
    , private router: Router
    , private notifier: NotifierService
    , private modalService: NgbModal
    , private userService: UserService
    , private exportService: ExportService
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , public datepipe: DatePipe,
     private changeDetectorRef: ChangeDetectorRef) { }

  ngOnInit(): void {

    this.getUserdetails();
    this.loadClinics();
    this.loadPatients();
    this.getOrgisCAAorNot();
    this.expandCollapse();



  }

  public getOrgisCAAorNot() {




    if (this.userService.CurrentUser) {


    }
    else {
      let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {

          userLoaded.unsubscribe();
        }
      })
    }
  }


  // public patientNameChanged() {
  //   this.loadPatients();
  // }

  private loadPatients() {
    
    this.patientService.getPatients(this.patientName, this.clinicId!=-1  ?this.clinicId:0).subscribe((data: any) => {
      this.patients = data;
      data.forEach(element => {
        if (element.firstName.length > 35) {
          element.firstName = element.firstName.substring(0, 35);
        }
        if (element.lastName.length > 35) {
          element.lastName = element.lastName.substring(0, 35);
        }
      });
    });
  }

  // public clinicChanged() {
  //   setTimeout(() => {
  //     this.loadPatients();
  //   });
  // }

  public editUser(element) {
    this.router.navigate(['/app/patient/info', element.patientId]);
  }
  loadClinics() {
    var allClinics =    { 'clinicName':Constants.All, 'clinicId': -1 };
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        if(data){
          this.clinicList = data;
          this.clinicList.unshift(allClinics);
          var index = this.clinicList.indexOf(allClinics)
        this.clinicId=this.clinicList[index].clinicId;
          
        }


 
    
         
      }
    )
  }

  openNote(element) {

    if (this.isCaseManagement) {
      this.patientService.caseNotebyParticipant(element.patientId).subscribe(
        (note: any) => {
          if (note) {

            this.patientNote = note;
            if (this.patientNote.length > 0) {
              this.patientNote.forEach(element => {
                element.notesArray.forEach(obj => {
                  var temp = new Date(obj.noteDate).toLocaleString("en-US")
                  obj.noteDate = new Date(temp + ' UTC');

                });
              });

            }


            const ViewNotedialogRef = this.modalService.open(ClinicianPopupComponent, { size: 'lg', windowClass: 'modalstyle' });
            ViewNotedialogRef.componentInstance.patientNote = this.patientNote;
          }
        });
    }
    else {
      this.patientService.getPatientNoteByPatientId(element.patientId).subscribe(
        (note: any) => {
          this.patientNote = note;
          if (this.patientNote.length > 0) {
            this.patientNote.forEach(element => {
              var temp = new Date(element.appointmentDate).toLocaleString("en-US")
              element.appointmentDate = new Date(temp + ' UTC');
            });
          }
          const dialogRef = this.modalService.open(ClinicianPopupComponent, { size: 'lg', windowClass: 'modalstyle' });
          dialogRef.componentInstance.patientNote = this.patientNote;
        });
    }

    //  this.router.navigate(['/app/patient/note', element.patientId]);
  }

  delete() {

    if (this.isCaseManagement) {
      this.patientService.ValidCasesAvailabelwithPatient(this.itemTobeDeleted.patientId).subscribe(
        (data: any) => {
          if (data == "") {
            this.DeleteMethod();
            this.deleteConfirm = false;

          }
          else {
            this.notifier.notify('error', this.translateOrgSpecific.transform("UserDeleteerrorrelatedCases"))

          }
        });
    }
    else {
      this.DeleteMethod();
    }


  }
  DeleteMethod() {
    this.patientService.deletePatient(this.itemTobeDeleted.patientId).subscribe(
      (data: any) => {


        if (data.status == Constants.Success) {

          this.loadPatients();
          this.notifier.notify('success', this.ClientLabel + " " + this.translateOrgSpecific.transform("InformationDeleteMessage"))
        }
        else if (data.status == Constants.Exists) {
          this.notifier.notify('error', this.translateOrgSpecific.transform("DeleteUserErrorMessageRelatedAppoinment"))

        }
        else if (data.status == Constants.CheckedIn) {
          this.notifier.notify('error', this.translateOrgSpecific.transform("CannotDeleteUserMessage"))

        }
        this.deleteConfirm = false;
      }
    );
  }






  confirmDelete(patient) {
      this.delete_content_name="("+patient.firstName+" " + patient.lastName+") ?";
    this.deleteConfirm = true;
    this.itemTobeDeleted = patient;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  getUserdetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      if (info) {
        if (info.isCaseManagement) {
          this.isCaseManagement = true;
        }
        this.appUserdata = info;
        debugger;
        this.role = this.translateOrgSpecific.transform(info.roles[0]);
      }
    });
  }

  resendInvitation(data) {
    this.resendInvitationConfirm = true;
    this.patientData = data;
  }

  cancelResend() {
    this.resendInvitationConfirm = false;
  }

  resend() {
    this.userData.apportisUserId = this.patientData.patientId;
    this.userData.firstName = this.patientData.firstName;
    this.userData.email = this.patientData.email;
    this.userService.resendInvitation(this.userData).subscribe(
      (data: any) => {
        this.loadPatients();
        if (data.status) {
          this.notifier.notify('success', this.translateOrgSpecific.transform("ResendInvitation"))
        }
        this.resendInvitationConfirm = false;
      }
    )
  }

  exportXL(): void {
    let exportpatients: any = [];
    var newlist: any[] = [];
    var filter: any[];
    let isSame: boolean = false;
    let sameRow: boolean = false;
    this.patientService.getExportData(this.patientName, this.clinicId).subscribe((data: any) => {
      exportpatients = data;
      filter = exportpatients;
      for (let i = 0; i < filter.length; i++) {
        let obj: any = {};
        if (filter[i].notes && filter[i].notes.length) {
          for (let j = 0; j < filter[i].notes.length; j++) {
            if (isSame == false) {
              let aptDate = new Date(new Date(filter[i].notes[j].appointmentDate).toLocaleString("en-US") + ' UTC');
              obj = {
                'First name': filter[i].firstName,
                'Last name': filter[i].lastName,
                'Email': filter[i].email,
                'Appointment Date': this.datepipe.transform(aptDate, 'MM/dd/yyyy hh:mm a'),
                [this.ClinicianLabel]: filter[i].notes[j].clinicianName,
                'Notes': filter[i].notes[j].note
              }
              newlist.push(obj);

              isSame = true;
            }
            else {
              let aptDate = new Date(new Date(filter[i].notes[j].appointmentDate).toLocaleString("en-US") + ' UTC');
              obj = {
                'Appointment Date': this.datepipe.transform(aptDate, 'MM/dd/yyyy hh:mm a'),
                [this.ClinicianLabel]: filter[i].notes[j].clinicianName,
                'Notes': filter[i].notes[j].note
              }
              newlist.push(obj);

            }
          }
          isSame = false;
        }



        else if (filter[i].casenotes && filter[i].casenotes.length > 0) {

          for (let j = 0; j < filter[i].casenotes.length; j++) {
            if (sameRow == false) {




              if (filter[i].casenotes[j].notesArray && filter[i].casenotes[j].notesArray.length) {

                for (let k = 0; k < filter[i].casenotes[j].notesArray.length; k++) {

                  if (isSame == false) {
                    let aptDate = new Date(new Date(filter[i].casenotes[j].notesArray[k].noteDate).toLocaleString("en-US") + ' UTC');
                    obj = {
                      'First name': filter[i].firstName,
                      'Last name': filter[i].lastName,
                      'Email': filter[i].email,
                      'Case Name': filter[i].casenotes[j].issuCgy,
                      'Case Status': filter[i].casenotes[j].caseStatus,
                      'Appointment Date': this.datepipe.transform(aptDate, 'MM/dd/yyyy hh:mm a'),

                      [this.ClinicianLabel]: filter[i].casenotes[j].notesArray[k].caseManager,

                      'Notes': filter[i].casenotes[j].notesArray[k].notes
                    }
                    isSame = true;
                    newlist.push(obj);

                  }
                  else {
                    let aptDate = new Date(new Date(filter[i].casenotes[j].notesArray[k].noteDate).toLocaleString("en-US") + ' UTC');
                    obj = {
                      'Appointment Date': this.datepipe.transform(aptDate, 'MM/dd/yyyy hh:mm a'),
                      [this.ClinicianLabel]: filter[i].casenotes[j].notesArray[k].caseManager,
                      'Notes': filter[i].casenotes[j].notesArray[k].notes
                    }
                    newlist.push(obj);

                  }

                }
                isSame = false;
              }
              else {
                obj = {
                  'First name': filter[i].firstName,
                  'Last name': filter[i].lastName,
                  'Email': filter[i].email,
                  'Case Name': filter[i].casenotes[j].issuCgy,
                  'Case Status': filter[i].casenotes[j].caseStatus,
                }
                newlist.push(obj);

              }
              sameRow = true;
            }
            else {




              if (filter[i].casenotes[j].notesArray && filter[i].casenotes[j].notesArray.length) {

                for (let k = 0; k < filter[i].casenotes[j].notesArray.length; k++) {

                  if (isSame == false) {
                    let aptDate = new Date(new Date(filter[i].casenotes[j].notesArray[k].noteDate).toLocaleString("en-US") + ' UTC');
                    obj = {

                      'Case Name': filter[i].casenotes[j].issuCgy,
                      'Case Status': filter[i].casenotes[j].caseStatus,
                      'Appointment Date': this.datepipe.transform(aptDate, 'MM/dd/yyyy hh:mm a'),

                      [this.ClinicianLabel]: filter[i].casenotes[j].notesArray[k].caseManager,

                      'Notes': filter[i].casenotes[j].notesArray[k].notes
                    }
                    isSame = true;
                    newlist.push(obj);

                  }
                  else {
                    let aptDate = new Date(new Date(filter[i].casenotes[j].notesArray[k].noteDate).toLocaleString("en-US") + ' UTC');
                    obj = {
                      'Appointment Date': this.datepipe.transform(aptDate, 'MM/dd/yyyy hh:mm a'),
                      [this.ClinicianLabel]: filter[i].casenotes[j].notesArray[k].caseManager,
                      'Notes': filter[i].casenotes[j].notesArray[k].notes
                    }
                    newlist.push(obj);

                  }

                }
                isSame = false;
              }
              else {
                obj = {

                  'Case Name': filter[i].casenotes[j].issuCgy,
                  'Case Status': filter[i].casenotes[j].caseStatus,
                }
                newlist.push(obj);

              }
            }
          }
          sameRow = false;
        }
        else {
          obj['First name'] = filter[i].firstName;
          obj['Last name'] = filter[i].lastName;
          obj['Email'] = filter[i].email;
          newlist.push(obj);
        }

      }
      this.exportService.exportAsExcelFile(newlist, 'Clients Report');
    });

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

      //default

      $('#leftslide').click(function () {
        $("#navInfo").css("width", "25%");
        $("#navInfo").css("height", "99%");
        // $("#navInfo").css("display","block")
        $("#videoInfo").css("width", "75%");       
        $('#leftslide').hide();
        $("#rowbody").css("display", "block")
        $("#rowheader").css("display", "block")
        // $("#videoInfo").addClass("rightSlideborder")

      });
      $('#rightslide').click(function () {
        $("#navInfo").css("width", "0%");
        $("#videoInfo").css("width", "100%");
        $('#leftslide').show();
        $("#rowheader").css("display", "none")
        $("#rowbody").css("display", "none")
        // $("#navInfo").css("display","none")
        // $("#videoInfo").removeClass("rightSlideborder")

      });

    });
  }

  getpatientList(){
    this.loadPatients();

  }
  redirectToProfile(patientId){
    this.router.navigate(['/app/user/participant-profile', patientId]);
  }
}