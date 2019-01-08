import { Component,OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators, FormControl,ReactiveFormsModule  } from '@angular/forms';
import { OrgService } from "../org.service";
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
    selector: 'app-organization',
    templateUrl: './organization.component.html',
    styleUrls: ['./organization.component.scss']
})
export class OrganizationComponent implements OnInit{

    orgForm:FormGroup;
    ClinicalOrgName:string;

    orgId:any;

    constructor(private fb: FormBuilder,private orgService: OrgService,private router: Router){}

    ngOnInit() { 
        this.initDefaultForm();
       this.orgService.getOrganizationDetails().subscribe(
           (data:any)=>{
               console.log(data);
               this.ClinicalOrgName = data.clinicalOrgName;
               this.initForm();
           }
           
       );
    }
    initDefaultForm() {
        this.orgForm=this.fb.group({
            'ClinicOrgName':new FormControl('',Validators.required)
        });
    }
    initForm() {
        this.orgForm=this.fb.group({
            'ClinicOrgName':new FormControl(this.ClinicalOrgName,Validators.required)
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

    onCancel(){
        this.router.navigate(['/app/organization/list']);
    }
}