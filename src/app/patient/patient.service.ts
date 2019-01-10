import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class PatientService {
    private baseUrl = environment.apibaseUrl;

    constructor(private http: HttpClient) { }

    public getPatients(patient: string, clinic: number) {
        return this.http.get(this.baseUrl + '/patient/list?patient=' + patient + '&clinic=' + clinic);
    }
    public savePatient(user: any) {
        return this.http.post(this.baseUrl + '/patient/', user);
    }
    public getPatient(patientId) {
        return this.http.get(this.baseUrl + '/user/data?id=' + patientId);
    }

    public getClinics() {
        return this.http.get(this.baseUrl + '/clinician/clinics');
    }

    public loadClinicians(clinicId: number) {
        return this.http.get(this.baseUrl + '/clinician/list?clinicId=' + clinicId);
    }
}