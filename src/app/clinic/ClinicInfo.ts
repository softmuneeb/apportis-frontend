import { AddressInfo } from '../user/AddressInfo';

export class ClinicInfo {
    clinicId: number;
    clinicName: string;
    clinicalOrgId: number;
    address_id: number;
    clinicImgId: string;
    address: AddressInfo;
    AppointmentTypes: number[];
    isClientAppointmentBook: boolean;
    timeZone: string;
    scheduleId: number;
}
