export class AnnouncementInfo {
    announcementId: number;
    title: string;
    announcementText: string;
    targetType: number;
    clinics: number[];
    startDate: string;
    endDate: string;
    clinicsNotinAppuser?: number[];
}
