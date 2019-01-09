import { Component, OnInit } from '@angular/core';
import { PatientService } from '../patient.service';

@Component({
    selector: 'app-patient.list',
    templateUrl: './patient.list.component.html'
})
export class PatientListComponent implements OnInit {
    public patients;

    constructor(private patientService: PatientService
    ) { }

    ngOnInit(): void {
        this.patientService.getPatients('', 0).subscribe((data: any) => {
            this.patients = data;
            console.log(this.patients);
        });
    }
}
