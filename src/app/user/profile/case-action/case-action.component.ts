import { Component, OnInit, Input } from '@angular/core';
import { UserService } from '../../user.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Constants } from 'src/app/app.constants';
import { CaseAction } from './case-action';

@Component({
  selector: 'app-case-action',
  templateUrl: './case-action.component.html',
  styleUrls: ['./case-action.component.css']
})
export class CaseActionComponent implements OnInit {

  @Input() public casedata;
  public actionTypeList: any[];
  actionTypePlaceHolder: string = 'select';
  actionTypeOptions: any[];
  actionId: number = 0;
  actionTypeId: number = 0;
  isOtherChoice: boolean =false;
  notes: string;
  caseAction = new CaseAction();

  constructor(private userService: UserService
    , public activeModal: NgbActiveModal) { }

  ngOnInit() {
    console.log(this.casedata,'casedata')
    this.loadActionTypes();
  }

  onCancel(){
    this.activeModal.close();
  }

  private loadActionTypes() {
    this.userService.getActionTypeList(this.casedata.caseId).subscribe((actionType: any) => {
      this.actionTypeList = actionType;console.log(actionType,'actiontype')
    });
  }

  actionTypeChange(actionTypeId){
    console.log(actionTypeId,'data')
    this.userService.getActionTypeOptions(actionTypeId).subscribe((actionTypeOptions: any) => {
      this.actionTypeOptions = actionTypeOptions;
      console.log(actionTypeOptions,'actionTypeOptions')
    })
  }

  actionChange(action){
    this.actionId = action.actionId;
    console.log(action.actionId,'actionid')
    this.isOtherChoice = action.actionName == Constants.Other? true : false;
  }

  saveAction(){
    this.caseAction.actionTypeId = this.actionTypeId;
    this.caseAction.actionId = this.actionId;
    this.caseAction.notes = this.notes;
    console.log(this.caseAction,'save')
    this.userService.saveAction(this.caseAction).subscribe((result: any) => {
      console.log(result,'result');
    });
  }

}
