import { RelationDetail } from "./relationDetail";

export class FamilyInfo {
    firstName: string;
    lastName: string;
    email: any;
    relatonDetails: RelationDetail[];
    clinics: number[];
    clinicsNotinAppuser?: number[]; 
}