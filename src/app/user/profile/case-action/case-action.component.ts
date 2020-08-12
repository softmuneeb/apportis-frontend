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
  caseActionId: number = 0;

  constructor(private userService: UserService
    , public activeModal: NgbActiveModal) { }

  ngOnInit() {
    this.loadActionTypes();
  }

  onCancel(){
    this.activeModal.close();
  }

  getSavedActionData(){
    this.userService.getSavedActionData(this.casedata.caseId).subscribe((data: any) => {
      this.caseAction = data;
      if(data){
        this.caseActionId = data.caseActionId;
        this.actionTypeId = data.actionTypeId;
        this.actionId = data.actionId;
        this.notes = data.notes;
      }

    
    })
  }

  private loadActionTypes() {
    this.userService.getActionTypeList(this.casedata.caseId).subscribe((actionType: any) => {
      this.actionTypeList = actionType;
      if(this.actionTypeList){
        this.actionTypeId = this.actionTypeList[0].actionTypeId;
      }      
      this.getSavedActionData();
    });
  }

  actionTypeChange(actionTypeId){
    this.userService.getActionTypeOptions(actionTypeId).subscribe((actionTypeOptions: any) => {
      this.actionTypeOptions = actionTypeOptions;
    })
  }

  actionChange(action){
    this.actionId = action.actionId;
    this.isOtherChoice = action.actionName == Constants.Other? true : false;
  }

  saveAction(){
    this.caseAction.caseActionId = this.caseActionId;
    this.caseAction.actionTypeId = this.actionTypeId;
    this.caseAction.actionId = this.actionId;
    this.caseAction.notes = this.notes;
    this.caseAction.caseId = this.casedata.caseId;
    this.userService.saveAction(this.caseAction).subscribe((result: any) => {
      if(result.caseActionId){
        this.activeModal.close(result);
      }
    });
  }

}
