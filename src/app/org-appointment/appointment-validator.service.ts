import { Injectable } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ValidatorService } from 'angular4-material-table';

@Injectable()
export class AppointmentValidatorService implements ValidatorService {

    getRowValidator(): FormGroup {
        return new FormGroup({
            'AppointmentTypeId': new FormControl(),
            'SlotSize': new FormControl(null, Validators.required),
            'BillingCode': new FormControl(),
        });
    }
}
