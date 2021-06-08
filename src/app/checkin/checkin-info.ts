export class Checkininfo {
    patientId: number;
    clinicId: number;
    clinicianId?: number;
    checkinTime: Date;
    waitingRoomType: string;
    // waitingRoomLevel: string;
    caseIdList: any;
    currentDt: any;
    timeZone: any;
    is_social_worker: boolean;
}
