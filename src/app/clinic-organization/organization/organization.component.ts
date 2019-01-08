import { Component,OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators, FormControl,ReactiveFormsModule  } from '@angular/forms';
import { OrgService } from "../org.service";
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'app-organization',
    templateUrl: './organization.component.html',
    styleUrls: ['./organization.component.scss']
})
export class OrganizationComponent implements OnInit{

    orgForm:FormGroup;
    ClinicalOrgName:string;

    orgId:any;

    constructor(private fb: FormBuilder,private orgService: OrgService){}

    ngOnInit() { 
        this.initDefaultForm();
    //    this.orgService.getOrganizationDetails(this.orgId).subscribe(
    //        (data:any)=>{
    //            console.log(data);
    //        }
    //    );
    }
    initDefaultForm() {
        this.orgForm=this.fb.group({
            'ClinicOrgName':new FormControl('',Validators.required)
        });
    }
    initForm() {
        this.orgForm=this.fb.group({
            'ClinicOrgName':new FormControl('ClinicalOrgName',Validators.required)
        });
    }
    onOrgSave(){
        this.orgService.saveOrganization(this.orgForm.value.ClinicOrgName).subscribe((data: HttpResponse<any>) => {
            window.alert("Your information has been saved!")
          },
            ((err: HttpErrorResponse) => {
      
            })
          )
    }
}