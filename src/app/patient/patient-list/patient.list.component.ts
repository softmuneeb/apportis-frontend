import { Component, OnInit } from '@angular/core';
import { PatientService } from '../patient.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-patient.list',
    templateUrl: './patient.list.component.html'
})
export class PatientListComponent implements OnInit {
    public patients: any[];
    public patientName: string = '';
    public displayedColumns: string[] = ['firstName', 'lastName', 'email', 'patientId'];

    constructor(private patientService: PatientService
        , private router: Router) { }

    ngOnInit(): void {
        this.loadPatients();
    }

    public patientNameChanged() {
        this.loadPatients();
    }

    private loadPatients() {
        this.patientService.getPatients(this.patientName, 0).subscribe((data: any) => {
            this.patients = data;
        });
    }

    public editUser(element) {
        this.router.navigate(['/app/patient/info', element.patientId]);
    }
}
