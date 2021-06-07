import { AppointmentSlot } from './org-appointment/AppointmentSlot';

export class AppointmentInfo {
    AppointmentTypeId: number;
    AppointmentTypeName: string;
    SlotSizes: AppointmentSlot[];
    ClinicIds: number[];
}
