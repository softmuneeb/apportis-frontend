import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common';

@Component({
    selector: 'app-patient',
    templateUrl: './patient.component.html'
})
export class PatientComponent implements OnInit {
    public isClinician:boolean = true;
    constructor(private userService:UserService) { }

    ngOnInit(): void { 
        if(this.userService.CurrentUser){
            
        }
    }   

    public showClinic(role){
        if(role != Role.Clinician){
            this.isClinician = false;
        }
    }
}
