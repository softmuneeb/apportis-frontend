import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { NewCase } from 'src/app/common/new-case/new-case';
import { TelPipe } from 'src/app/common/pipes/tel.pipe';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { ParticipantLibraryAddDocsComponent } from 'src/app/my-library/participant-library-add-docs/participant-library-add-docs.component';
import { OrgService } from 'src/app/organization/org.service';
import { ResourcesService } from 'src/app/resources/resources.service';
import { AddGeneralQuestionComponent } from 'src/app/user/add-general-question/add-general-question.component';
import { UserService } from 'src/app/user/user.service';
import { UserInfo } from 'src/app/user/UserInfo';
@Component({
  selector: 'app-edit-participant-profile',
  templateUrl: './edit-participant-profile.component.html',
  styleUrls: ['./edit-participant-profile.component.css']
})
export class EditParticipantProfileComponent implements OnInit {
  modalOption: NgbModalOptions = {};
  userDoclist: any[] = [];
  dob: any;
  delete_content_name: string;
  userInfo: UserInfo = new UserInfo();
  userId: any = 0;
  countylist: any;
  county: number;
  Defaultcaseid: number;
  newCaseQuestions: any[] = [];
  GeneralQuestions: any[] = [];
  is_general_answered: boolean = false;
  question_answer: any[] = [];
  is_others_choice: boolean = false;
  othersReason: any;
  newCase = new NewCase();
  GeneralCase = new NewCase();
  defaultImageUrl: string = "assets/images/profile-icon.png";
  profileimgurl: string;
  is_image_available: boolean = false;
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;
  tabType: string;
  last_element_call: boolean = true
  //general-tab
  general_question_answer: any[] = [];

  general_is_answered: boolean = false;
  is_gen_others_choice: boolean = false;
  GenothersReason: any;
  generaltabClicked: boolean = false;
  infotabClicked: boolean = false;
  doctabClicked: boolean = false;
  fullName: string;
  age: string;
  //ForTopmenu
  username: string;
  isCaseManagement: boolean = false;
  topMenuprofileImageUrl: string;
  role: string;
  orgLogoImageUrl: string
  public currentpage: any;
  countryPhCodeList: any[] = [];
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  constructor(private resourceService: ResourcesService
    , private modalService: NgbModal
    , private route: ActivatedRoute
    , private titleService: Title
    , private userService: UserService
    , private notifier: NotifierService
    , private tel: TelPipe
    , private router: Router
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private orgService: OrgService) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("EditProfile") + " | "+this.translateOrgSpecific.transform("PageTitle"));
    this.getCountryCodeList();
    this.route.params.subscribe(param => {
      if (param['id']) {

        if (param['type']) {
          this.userId = param['id'];
          this.tabType = param['type'];
          this.getParicipantDetails();

          this.tabClicked();

        }
      }
    });
    this.getOrganizationDetails();
    this.GetUserDetails();
  }
  GetUserDetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      this.username = info.firstName + ' ' + info.lastName;
      this.role = info.roles[0];
      this.role = this.translateOrgSpecific.transform(this.role);

      if (info.isCaseManagement) {
        this.isCaseManagement = true;
      }
      else {
        this.isCaseManagement = false;
      }
      if (this.username.length > 35) {
        this.username = this.username.substring(0, 35);
      }
      this.topMenuprofileImageUrl = info.profileImageUrl;
      this.userService.CurrentUser = info;
    });
  }
  tabClicked() {
    if (this.tabType == 'generalQuestion') {
      this.generaltabClicked = true;
      this.infotabClicked = false;
      this.doctabClicked = false;
      this.general_question_answer = [];

      this.getGeneralAnswerList();
      this.getParicipantDetails();
    }
    else if (this.tabType == 'basicInfo') {
      this.infotabClicked = true;
      this.generaltabClicked = false;
      this.doctabClicked = false;
      this.question_answer = [];

      this.getCountyDetails();
    }
    else if (this.tabType == 'Docs') {
      this.doctabClicked = true;
      this.generaltabClicked = false;
      this.infotabClicked = false;
      this.getLibraryDocsList();
      this.getParicipantDetails();
    }
  }
  listClicked(element) {
    this.tabType = element;
    this.tabClicked();
  }
  cancel() {

    this.router.navigate(["/clinicianvideo/participantprofile/", this.userId]);

  }
  getOrganizationDetails() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        if (data.orgLogoUrl != null && data.orgLogoUrl != undefined && data.orgLogoUrl != '') {
          this.orgLogoImageUrl = data.orgLogoUrl;
        }
        else {
          //setting this as a default image for now. We will need to replace University_Hospital with a generic placeholder image if the organization doesn't have a logo.
          this.orgLogoImageUrl = '../../assets/logo.png';
        }
      }
    )
  }
  getParicipantDetails() {
    this.userService.getParicipantDetails(this.userId).subscribe((result: any) => {
      if (result) {
        this.userInfo.firstName = result.firstName;
        this.userInfo.lastName = result.lastName;
        this.userInfo.userName = result.userName;
        this.userInfo.email = result.email;
        this.userInfo.phone = this.tel.transform(result.phoneNumber);
        if(this.userInfo.countryCodeId > 0){
          this.userInfo.countryCodeId = result.countryCodeId;
        }
        this.fullName = result.firstName + " " + result.lastName;
        this.age = result.age;
        if (result.profileUrl != "") {
          this.is_image_available = true;
          this.profileimgurl = result.profileUrl
        }
        if (result.dob)
          this.userInfo.dob = new Date(result.dob);
        this.userInfo.countyId = result.countyId;
        this.Defaultcaseid = result.caseId;
        this.DefaultCaseAnswerAndQuestion();
      }
    })
  }
  DefaultCaseAnswerAndQuestion() {
    this.userService.DefaultCaseAnswerAndQuestion(this.Defaultcaseid).subscribe((result: any) => {
      if (result) {
        this.newCaseQuestions = result;

        //  Below foreach for save allready answered questions to question_answer array  
        //elementanswer== 0 means ,question have multipile answers(checkbox type)
        //elementanswer= null means ,question not answered(client created cases)
        this.newCaseQuestions.forEach(element => {
          if (element.answer != null && element.answer != "") {
            if (element.answer == 0) {
              let index = 0; // index of checkbox answerlist
              element.checkboxAnswerChoiceIdList.forEach(obj => {
                var a = { answer: element.answer, 'answerChoiceId': obj, 'answerText': element.checkboxAnswerTextList[index], 'issueQuestionId': element.issueQuestionId, 'remarks': element.checkboxRemarkList[index], 'isChecked': true }
                this.question_answer.push(a);
                index++;
              });

            } else {
              var a = { answer: element.answer, 'answerChoiceId': element.answer, 'answerText': element.answerText, 'issueQuestionId': element.issueQuestionId, 'remarks': element.remarks }
              this.question_answer.push(a);
            }


          }

        });

        // below code for question type radio buttons and other text  binding
        if (this.newCaseQuestions[0].questiontypeCd == Constants.RadioButtonType) {

          var qid = this.newCaseQuestions[0].issueQuestionId;

          var found = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);

          if (!found) {
            this.is_others_choice = false;
          }

          if (!found) {

            found = this.question_answer.find(ele => ele.issueQuestionId == qid);
          }
          const index = this.question_answer.indexOf(found)
          if (this.question_answer[index].remarks != "" && this.question_answer[index].answerText == Constants.Other) {

            this.is_others_choice = true;
            this.othersReason = this.question_answer[index].remarks;
          }
          else {
            this.is_others_choice = false;

          }



        }
        //Question type CheckBox, answer binding
        else if (this.newCaseQuestions[0].questiontypeCd == Constants.CheckBoxQuestion) {

          var question_id = this.newCaseQuestions[0].issueQuestionId;
          var other_found = this.question_answer.find(ele => ele.issueQuestionId == question_id && ele.answerText == Constants.Other);

          if (other_found) {
            this.is_others_choice = true;
            this.othersReason = other_found.remarks;
          }

        }


      }
      //



    })

  }



  getCountyDetails() {
    this.userService.getcountyList().subscribe((data: any) => {
      if (data) {
        this.countylist = data;

        this.getParicipantDetails();
      }

    });
  }





  onChange(event) {
    if (event.event.answerText == Constants.Other) {
      this.is_others_choice = true;
      this.othersReason = "";
    }
    const qid = event.event.issueQuestionId;
    const found = this.question_answer.find(ele => ele.issueQuestionId == qid);

    if (event.type == Constants.Radio) {

      if (found) {
        var index = this.question_answer.indexOf(found);
        this.question_answer.splice(index, 1);
        this.question_answer.push(event.event)
      }
      else {

        this.question_answer.push(event.event)
      }

    }

    else if (event.type == Constants.Check) {

      if (event.event.isChecked) {
        this.question_answer.push(event.event)

      }
      else {
        if (event.event.answerText == Constants.Other) {
          this.is_others_choice = false;
        }
        var checkbox_datafind = this.question_answer.find(ele => ele.answerChoiceId == event.event.answerChoiceId);
        this.question_answer.splice((this.question_answer.indexOf(checkbox_datafind)), 1);

      }
      var others_answer_found = this.question_answer.find(ele => ele.issueQuestionId == event.event.issueQuestionId && ele.answerText == Constants.Other);
      if (!others_answer_found) {

        this.is_others_choice = false;
        this.othersReason = "";
      }
    }

  }

  submit() {
    if (this.is_others_choice) {
      const found = this.question_answer.find(ele => ele.answerText == Constants.Other);
      const index = this.question_answer.indexOf(found)
      this.question_answer[index].remarks = this.othersReason
    }
    this.newCase.case_id = this.Defaultcaseid
    this.newCase.county_id = this.userInfo.countyId;
    this.newCase.client_id = this.userId;
    this.newCase.questionAndAnswer = this.question_answer;

    this.userInfo.newCase = this.newCase;
    if (this.userInfo.phone != null && this.userInfo.phone != undefined) {
      let ph = this.userInfo.phone;
      ph = ph.split('-').join('');
      this.userInfo.phone = ph;
    }


    this.userService.Updateprofile(this.userInfo).subscribe((result: any) => {
      if (result) {
        this.notifier.notify('success', this.translateOrgSpecific.transform('ProfileUpdateSuccess'));
        this.question_answer = [];
        this.getParicipantDetails();
      }
    });

  }

  AddGeneralQuestion() {


    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'invitestyle';
    const dialogRef = this.modalService.open(AddGeneralQuestionComponent, this.modalOption);
    dialogRef.componentInstance.data = { participantId: this.userId };
    dialogRef.result.then((result) => {
      // this.getParicipantCaseDetails();
    });


  }




  //Document Tab 
  getLibraryDocsList() {
    this.resourceService.getLibraryDocsList(this.userId).subscribe((list: any) => {
      if (list) {
        this.userDoclist = list;
      }
    });
  }

  delete() {
    this.resourceService.deleteLibraryResources(this.itemTobeDeleted.clientDocumentId, this.itemTobeDeleted.docUrl).subscribe(
      (data: any) => {
        this.getLibraryDocsList();
        this.notifier.notify('success', this.translateOrgSpecific.transform("LibraryDocsDeleteed"))
        this.getLibraryDocsList();
      });
    this.deleteConfirm = false;
  }
  confirmDelete(deleteData) {
    this.delete_content_name = "(" + deleteData.documentTitle + ") ?";
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }
  cancelDelete() {
    this.deleteConfirm = false;
  }
  //Document tab end


  //general question answer
  getGeneralAnswerList() {
    this.userService.getGeneralQuestionAndAnswer(this.userId).subscribe((data: any) => {
      if (data) {
        this.GeneralQuestions = data;
        if (this.newCaseQuestions.length > 0) {
          this.is_general_answered = true;
        }
        //  Below foreach for save allready answered questions to question_answer array  
        //elementanswer== 0 means ,question have multipile answers(checkbox type)
        //elementanswer= null means ,question not answered(client created cases)

        this.GeneralQuestions.forEach(element => {
          if (element.answer != null && element.answer != "") {
            if (element.answer == 0) {
              let index = 0; // index of checkbox answerlist
              element.checkboxAnswerChoiceIdList.forEach(obj => {

                var sub_found = element.answerChoice.find(ele => ele.answerChoiceId == obj);
                var a
                if (sub_found && sub_found.isShow && sub_found.subAnswerId > 0) {
                  a = { answer: element.answer, 'answerChoiceId': obj, 'answerText': element.checkboxAnswerTextList[index], 'issueQuestionId': element.issueQuestionId, 'remarks': element.checkboxRemarkList[index], 'isChecked': true, 'subAnswerId': sub_found.subAnswerId, isSublevel: true }

                }
                else {
                  a = { answer: element.answer, 'answerChoiceId': obj, 'answerText': element.checkboxAnswerTextList[index], 'issueQuestionId': element.issueQuestionId, 'remarks': element.checkboxRemarkList[index], 'isChecked': true }

                }
                this.general_question_answer.push(a);
                index++;
              });
              this.general_is_answered = true

            } else {
              var sub_found = element.answerChoice.find(ele => ele.answerChoiceId == element.answer);
              var arr
              if (sub_found && sub_found.isShow && sub_found.subAnswerId > 0) {
                if (sub_found.subAnswerString == Constants.Other) {
                  arr = {
                    answer: element.answer, 'answerChoiceId': element.answer, 'answerText': element.answerText, 'issueQuestionId': element.issueQuestionId, 'remarks': element.remarks, 'subAnswerId': sub_found.subAnswerId,
                    isSublevel: true, 'subAnswerString': sub_found.subAnswerString, 'subAnswerRemarks': sub_found.subAnswerRemarks
                  }

                }
                else {
                  arr = { answer: element.answer, 'answerChoiceId': element.answer, 'answerText': element.answerText, 'issueQuestionId': element.issueQuestionId, 'remarks': element.remarks, 'subAnswerId': sub_found.subAnswerId, isSublevel: true }

                }

              }
              else {
                arr = { answer: element.answer, 'answerChoiceId': element.answer, 'answerText': element.answerText, 'issueQuestionId': element.issueQuestionId, 'remarks': element.remarks }

              }
              this.general_question_answer.push(arr);
            }

            this.general_is_answered = true

          }


        });

        // below code for question type radio buttons answer binding
        if (this.GeneralQuestions[0].questiontypeCd == Constants.RadioButtonType) {

          var qid = this.GeneralQuestions[0].issueQuestionId;

          var found = this.general_question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);

          if (!found) {
            this.is_gen_others_choice = false;
          }

          if (!found) {

            found = this.general_question_answer.find(ele => ele.issueQuestionId == qid);
          }
          const index = this.general_question_answer.indexOf(found)
          if (this.general_question_answer[index].remarks != "" && this.general_question_answer[index].answerText == Constants.Other) {

            this.is_gen_others_choice = true;
            this.GenothersReason = this.general_question_answer[index].remarks;
          }
          else {
            this.is_gen_others_choice = false;

          }



        }
        //Question type CheckBox, answer binding
        else if (this.GeneralQuestions[0].questiontypeCd == Constants.CheckBoxQuestion) {

          var question_id = this.GeneralQuestions[0].issueQuestionId;
          var other_found = this.general_question_answer.find(ele => ele.issueQuestionId == question_id && ele.answerText == Constants.Other);

          if (other_found) {
            this.is_gen_others_choice = true;
            this.GenothersReason = other_found.remarks;
          }

        }


      }
      //



    })

  }

  //general end

  //General change event

  GenonChange(event, other) {



    if (event.event.answerText == Constants.Other && event.type != Constants.Submenu) {
      other.otherTextBoxclicked = true;
      other.otherChoiceAvailable = true;
    }


    const qid = event.event.issueQuestionId;
    const found = this.general_question_answer.find(ele => ele.issueQuestionId == qid);
    if (event.type == Constants.Radio) {

      if (event.event.answerText != Constants.Other) {
        other.otherTextBoxclicked = false;
        other.otherChoiceAvailable = false;
        other.remarks = "";

      }

      if (found) {
        this.general_question_answer.splice(this.general_question_answer.indexOf(found), 1);
        this.general_question_answer.push(event.event)
      }
      else {

        this.general_question_answer.push(event.event)
      }

    }

    else if (event.type == Constants.Check) {

      if (event.event.isChecked) {
        this.general_question_answer.push(event.event)

      }

      else {
        var checkbox_datafind = this.general_question_answer.find(ele => ele.answerChoiceId == event.event.answerChoiceId);


        this.general_question_answer.splice(this.general_question_answer.indexOf(checkbox_datafind), 1);
        var answer_found = this.general_question_answer.find(ele => ele.issueQuestionId == qid);
        if (!answer_found) {


        }

        if (event.event.answerText == Constants.Other) {
          other.otherTextBoxclicked = false;
          other.otherChoiceAvailable = false;
          other.remarks = "";
        }

      }
      var others_answer_found = this.general_question_answer.find(ele => ele.issueQuestionId == event.event.issueQuestionId && ele.answerText == Constants.Other);
      if (!others_answer_found) {

        this.is_gen_others_choice = false;
        this.GenothersReason = "";
      }
    }
    else if (event.type == 'Submenu') {

      var sub_answer_available = this.general_question_answer.find(ele => ele.answerChoiceId == event.event.answerHeadId);
      if (sub_answer_available) {
        const index = this.general_question_answer.indexOf(sub_answer_available)
        this.general_question_answer[index].subAnswerId = event.event.nestedAnswerChoiceId;
        this.general_question_answer[index].subAnswerString = event.event.answerText;
      }
    }
  }

  //
  submitGeneralquestions() {
    var count_others = 0;
    var sub_other_count = 0;
    var others_txtbox_filled = false;
    this.GeneralCase.client_id = this.userId;
    this.GeneralQuestions.forEach(element => {
      if (element.remarks != "" && element.remarks != undefined) {
        const found = this.general_question_answer.find(ele => ele.answerText == Constants.Other && ele.issueQuestionId == element.issueQuestionId);
        if (found) {
          const index = this.general_question_answer.indexOf(found)
          this.general_question_answer[index].remarks = element.remarks;
          if (element.remarks != undefined && element.remarks != null && element.remarks != "")
            count_others = count_others + 1;
        }

      }
      element.answerChoice.forEach(obj => {
        if (obj.isSublevel) {
          obj.subAnswerList.forEach(sub_obj => {
            if (sub_obj.remarks != "" && sub_obj.remarks != undefined) {
              const found = this.general_question_answer.find(ele => ele.subAnswerString == Constants.Other && ele.subAnswerId == sub_obj.nestedAnswerChoiceId);
              if (found) {
                const index = this.general_question_answer.indexOf(found)
                this.general_question_answer[index].subAnswerRemarks = sub_obj.remarks;
                if (sub_obj.remarks != undefined && sub_obj.remarks != null && sub_obj.remarks != "")
                  sub_other_count = sub_other_count + 1;

              }

            }
          });


        }

      });


    });
    this.GeneralCase.questionAndAnswer = this.general_question_answer;
    var sub_arry = this.general_question_answer.filter(obj => (obj.answerText == Constants.Other))
    var sub_other_arry = this.general_question_answer.filter(obj => (obj.subAnswerString == Constants.Other))

    if (sub_arry.length > 0) {
      if (count_others == sub_arry.length) {
        others_txtbox_filled = true;
      }
      else {
        others_txtbox_filled = false;
      }

    }
    else {
      others_txtbox_filled = true;

    }
    //
    if (sub_other_arry.length > 0 && others_txtbox_filled) {

      if (sub_other_count == sub_other_arry.length) {
        others_txtbox_filled = true;

      }
      else {
        others_txtbox_filled = false;

      }
    }

    //
    if (others_txtbox_filled) {
      this.saveGeneralService();

    }
    else {
      this.notifier.notify('error', this.translateOrgSpecific.transform('OthersTextboxError'));

    }


  }

  saveGeneralService() {
    this.userService.saveGeneralCase(this.GeneralCase).subscribe(
      (data: any) => {
        if (data) {
          this.notifier.notify('success', this.translateOrgSpecific.transform("GeneralQuestionUpdated"))


        }
      }
    );
  }

  addDoc(id?) {
    const modalRef = this.modalService.open(ParticipantLibraryAddDocsComponent);
    modalRef.componentInstance.id = id;
    modalRef.componentInstance.userId = this.userId;

    modalRef.result.then((result) => {
      this.getLibraryDocsList();

    }).catch((error) => {
      this.getLibraryDocsList();
    });
  }
  editDocs(id) {

    this.open(id);
  }

  open(id?) {
    this.deleteConfirm = false;
    const modalRef = this.modalService.open(ParticipantLibraryAddDocsComponent);
    modalRef.componentInstance.id = id;
    modalRef.componentInstance.userId = this.userId;
    modalRef.result.then((result) => {
      this.getLibraryDocsList();


    }).catch((error) => {
      this.getLibraryDocsList();

    });
  }

  getCountryCodeList(){
    this.userService.getCountryCodeList().subscribe((data: any) => {
      if(data.length){
        this.countryPhCodeList = data;
          this.userInfo.countryCodeId = data[0].codeId;
      }
    })
  }

}

