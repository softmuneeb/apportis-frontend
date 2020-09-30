import { Component, ElementRef, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { NewCase } from 'src/app/common/new-case/new-case';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from '../user.service';

@Component({
  selector: 'app-add-general-question',
  templateUrl: './add-general-question.component.html',
  styleUrls: ['./add-general-question.component.css']
})
export class AddGeneralQuestionComponent implements OnInit {

  constructor(public activeModal: NgbActiveModal
    , private appointmentService: AppointmentService
    , private notifier: NotifierService,
    private transorgpipe: TranslateOrgSpecificPipe,
    private userService: UserService,
    private elementRef: ElementRef,

  ) { }
  question_footer;
  @Input() public data;
  newCaseQuestions: any[] = [];
  case_question_block;
  last_element_call: boolean = true;
  count: number;
  question_array_length: number;
  is_last_que: boolean = false;
  is_prev_but: boolean = false;

  public currentlyClickedCardIndex: number;
  public array: any[] = [];
  public caseList: any[] = [];
  public county: number = 0;
  heading: string;
  caseCountyList: any[];
  selectedCases: any[] = [];
  newCase = new NewCase();
  role: string;
  is_participant: boolean = false;
  is_casemanager: boolean = false;
  participantId: number = 0;
  is_others_choice: boolean = false;
  question_answer: any[] = [];
  prev_clicked: boolean = false;
  othersReason: any;
  otherCase: any;
  is_answered: boolean = false;
  no_questions: boolean = false;




  ngOnInit() {
    this.question_footer = this.elementRef.nativeElement.querySelector('.question-footer');

    this.getGeneralquestions();


  }
  getGeneralquestions() {
    this.userService.getGeneralquestions().subscribe(
      (data: any) => {
        if (data.length > 0) {
          this.newCaseQuestions = data;
          this.question_array_length = this.newCaseQuestions.length;
          var question_array = [];
          question_array = data;
        }
      });

  }

  //closePopup
  closeModal(msg: string) {
    this.activeModal.close(msg);
  }

  callFunction() {
    if (this.last_element_call) {

      this.case_question_block = document.getElementsByClassName("case-question-div");
      if (this.question_array_length == 1) {
        this.is_last_que = true;
        this.is_prev_but = false;
      }
      (this.case_question_block[0] as HTMLElement).style.display = 'block';
      this.question_footer.style.display = 'block';

      this.count = 0;



    }
    this.last_element_call = false;

  }

  next() {
    let found;
    let index;
    let qid;
    this.is_answered = false;
    this.prev_clicked = false;

    // Save Other remarks
    if (this.is_others_choice) {
      qid = this.newCaseQuestions[this.count].issueQuestionId;
      found = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);
      if (!found) {
        found = this.question_answer.find(ele => ele.issueQuestionId == qid);
      }
      index = this.question_answer.indexOf(found)
      this.question_answer[index].remarks = this.othersReason
      this.is_others_choice = false;
    }
    this.othersReason = "";
    //


    // Next question already answered or not
    qid = this.newCaseQuestions[this.count + 1].issueQuestionId;
    found = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);
    if (!found) {
      found = this.question_answer.find(ele => ele.issueQuestionId == qid);
    }
    index = this.question_answer.indexOf(found)

    if (found) {

      this.is_answered = true;

      if (this.question_answer[index].remarks != "" || this.question_answer[index].answerText == Constants.Other) {


        this.is_others_choice = true;
        this.othersReason = this.question_answer[index].remarks;
      }
      else {
        this.is_others_choice = false;

      }
    }

    (this.case_question_block[this.count] as HTMLElement).style.display = 'none';
    this.is_prev_but = true;;

    this.count = this.count + 1;
    if (this.count == this.question_array_length - 1) {
      this.is_last_que = true;
    }
    if (this.count < this.question_array_length) {
      (this.case_question_block[this.count] as HTMLElement).style.display = 'block';
    }


  }

  prev() {
    let found;
    this.is_answered = true;
    var qid = this.newCaseQuestions[this.count - 1].issueQuestionId;
    found = this.question_answer.find(ele => ele.issueQuestionId == qid && ele.answerText == Constants.Other);

    if (!found) {
      this.is_others_choice = false;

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


    this.prev_clicked = true;
    (this.case_question_block[this.count] as HTMLElement).style.display = 'none';
    this.count = this.count - 1
    if (this.count <= 0) {
      this.is_prev_but = false;

    }
    this.is_last_que = false;

    (this.case_question_block[this.count] as HTMLElement).style.display = 'block';






  }
  onChange(event) {

    if (event.event.answerText == Constants.Other) {
      this.is_others_choice = true;
    }


    const qid = event.event.issueQuestionId;
    const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
    if (event.type == Constants.Radio) {

      if (event.event.answerText != Constants.Other) {
        this.is_others_choice = false;
        this.othersReason = "";

      }
      this.is_answered = true;

      if (found) {
        this.question_answer.splice(this.question_answer.indexOf(found), 1);
        this.question_answer.push(event.event)
      }
      else {

        this.question_answer.push(event.event)
      }

    }

    else if (event.type == Constants.Check) {

      if (event.event.isChecked) {
        this.question_answer.push(event.event)
        this.is_answered = true;

      }

      else {
        var checkbox_datafind = this.question_answer.find(ele => ele.answerChoiceId == event.event.answerChoiceId);


        this.question_answer.splice(this.question_answer.indexOf(checkbox_datafind), 1);
        var answer_found = this.question_answer.find(ele => ele.issueQuestionId == qid);
        if (!answer_found) {

          this.is_answered = false;

        }


      }
      var others_answer_found = this.question_answer.find(ele => ele.issueQuestionId == event.event.issueQuestionId && ele.answerText == Constants.Other);
      if (!others_answer_found) {

        this.is_others_choice = false;
        this.othersReason = "";
      }
    }
    else if (event.type == 'Submenu') {

      var sub_answer_available = this.question_answer.find(ele => ele.answerChoiceId == event.event.answerHeadId);
      if (sub_answer_available) {
        const index = this.question_answer.indexOf(sub_answer_available)
        this.question_answer[index].subAnswerId = event.event.nestedAnswerChoiceId;
      }
    }



  }

  submit() {

    if (this.is_others_choice) {
      var qid = this.newCaseQuestions[this.count].issueQuestionId;
      const found = this.question_answer.find(ele => ele.issueQuestionId == qid);
      const index = this.question_answer.indexOf(found)
      this.question_answer[index].remarks = this.othersReason
    }
    this.newCase.questionAndAnswer = this.question_answer;
    this.newCase.client_id = this.data.participantId;
    this.saveNewCase();



  }
  saveNewCase() {
    this.userService.saveGeneralCase(this.newCase).subscribe(
      (data: any) => {
        if (data) {

          this.closeModal(data.caseIds);
        }
      }
    );
  }

}
