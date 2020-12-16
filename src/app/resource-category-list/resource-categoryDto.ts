export class ResourceCategoryDto{

    resourceCategoryId: number;
    categoryName:string;
    description:string;
    clinicalOrgId:number;
    createUserId:number;
    createTs:Date;
    updateUserId:number;
    updateTs:Date;
    type:number;
    isMovedData: boolean;
    resourceCategoryFromSystemId: number;
}