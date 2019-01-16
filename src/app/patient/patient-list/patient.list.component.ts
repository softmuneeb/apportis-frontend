import { Component, OnInit } from '@angular/core';
import { PatientService } from '../patient.service';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/user/admin.service';


@Component({
    selector: 'app-patient.list',
    templateUrl: './patient.list.component.html'
})
export class PatientListComponent implements OnInit {
    public clinicList: any[] = null;
    public patients: any[];
    public patientName: string = '';
    public clinicId: number = 0;

    public displayedColumns: string[] = ['firstName', 'lastName', 'email', 'patientId'];

    constructor(private adminService: AdminService, private patientService: PatientService
        , private router: Router) { }

    ngOnInit(): void {
        this.loadClinics();
        this.loadPatients();
    }

    public patientNameChanged() {
        this.loadPatients();
    }

    private loadPatients() {
        this.patientService.getPatients(this.patientName, this.clinicId).subscribe((data: any) => {
            this.patients = data;
        });
    }

    public clinicChanged(){
        setTimeout(() => {
            this.loadPatients();
        });
    }

    public editUser(element) {
        this.router.navigate(['/app/patient/info', element.patientId]);
    }
    loadClinics() {
        this.adminService.getClinicList().subscribe(
          (data: any) => {
            this.clinicList = data;
          }
        )
      }
}
