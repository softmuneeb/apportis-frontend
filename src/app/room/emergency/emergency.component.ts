import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-emergency',
    templateUrl: './emergency.component.html',
    styleUrls: ['./emergency.component.css']
})
export class EmergencyComponent implements OnInit {
    public showPatient: boolean = false;
    constructor() { }

    ngOnInit(): void {

        setTimeout(() => {
            this.showPatient = true;
        }, 5000);
     }

     public noClick(){
         this.showPatient = false;
     }
}

