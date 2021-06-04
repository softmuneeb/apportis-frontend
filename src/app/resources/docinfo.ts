export class DocInfo {
    documentTitle: string;
    description: string;
    clinicalOrgId: number;
    docUrl: string;
    categoryCd: number;
    createTs: Date;
    clinicId: number[];
    resourceFile?: File;
    targetTypeId: number;
    clinicsNotinAppuser?: number[];
    externalLink: string;
    type: number;
    isResourceFromSystem: boolean;
    resourceFromSystemId: number;
}
