export interface Appointment {
    patientName: string;
    patientId: number;
    startTime: string;
    endTime: string;
    date: Date;
    slotSizeId: number;
    appointmentId: number;
    clinicId: number;
    clinicianId: number;
    role?: string;
    isvirtual: boolean;
}
