import { Component, OnInit } from '@angular/core';
import { ResourceCategoryListService } from './resource-category-list.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ResourceCategoryDto } from './resource-categoryDto';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';

@Component({
  selector: 'app-resource-category-list',
  templateUrl: './resource-category-list.component.html',
  styleUrls: ['./resource-category-list.component.css']
})
export class ResourceCategoryListComponent implements OnInit {

  resourceCategoryList: any = [];
  categoryName: string;
  description: string;
  resource_id: number;
  deleteConfirm: boolean = false;
  nameExist: boolean = false;
  itemTobeDeleted: any;
  public categoryInfo = new ResourceCategoryDto;

  constructor(private resourceCategory: ResourceCategoryListService, private modalService: NgbModal, private notifier: NotifierService,private translateOrgSpecific: TranslateOrgSpecificPipe) { }

  ngOnInit() {
    this.getResourceCategoryList();
  }

  getResourceCategoryList() {
    this.resourceCategory.getResourcecategoryList().subscribe((list: any) => {
      if (list) {
        this.resourceCategoryList = list;
      }
    });
  }


  open(content) {
    this.categoryName = "";
    this.description = "";
    this.resource_id = 0;
    this.nameExist = false;
    const modalRef = this.modalService.open(content, { centered: true }).result.then((result) => {


    }, (reason) => {
      this.modalService.dismissAll();
    });

  }

  onEdit(content, info: any, index: number) {
    this.resource_id = info.resourceCategoryId;
    this.categoryName = info.categoryName;
    this.description = info.description;
    this.nameExist = false;
    this.modalService.open(content, { centered: true }).result.then((result) => {

      // this.resourceCategoryList[index].categoryName = this.categoryName;
      // this.resourceCategoryList[index].description = this.description;

      this.categoryName = null;
      this.description = "";
    }
      , (reason) => {
        this.modalService.dismissAll();
      });
  }

  onSave() {

    this.categoryInfo.categoryName = this.categoryName;
    this.categoryInfo.description = this.description;
    this.categoryInfo.resourceCategoryId = this.resource_id;
    this.resourceCategory.checkCategoryNameExist(this.categoryInfo).subscribe((res: any) => {

      if (res == true) {
        this.nameExist = true;
        this.categoryName = "";
      }
      else {
        this.resourceCategory.saveResourceCategory(this.categoryInfo).subscribe((res: any) => {
          this.modalService.dismissAll()
          this.getResourceCategoryList();

        });
      }

    });

  }

  textChange() {
    this.nameExist = false;
  }


  onUpdate() {

    if (this.resource_id > 0) {
      this.categoryInfo.resourceCategoryId = this.resource_id;
      this.categoryInfo.categoryName = this.categoryName;
      this.categoryInfo.description = this.description
      this.resourceCategory.checkCategoryNameExist(this.categoryInfo).subscribe((res: any) => {
        if (res == true) {
          this.nameExist = true;
          this.categoryName = "";
        }
        else {
          this.resourceCategory.saveResourceCategory(this.categoryInfo).subscribe((res: any) => {
            this.modalService.dismissAll()
            this.getResourceCategoryList();

          });
        }
      });
    }



  }

  delete() {
    this.categoryInfo.resourceCategoryId = this.itemTobeDeleted.resourceCategoryId;

    this.resourceCategory.checkCategorylinked(this.categoryInfo).subscribe((res: any) => {

      if (res == true) {

        this.deleteConfirm = false;
        this.notifier.notify('error', this.translateOrgSpecific.transform("ResourceCategoryUsedInCategory"))
      }
      else {
        this.resourceCategory.deleteresourcesCategory(this.itemTobeDeleted.resourceCategoryId).subscribe((res: any) => {
          this.notifier.notify('success', this.translateOrgSpecific.transform("ResourceCategoryDeleted"))
          this.deleteConfirm = false;
          this.getResourceCategoryList();

        });
      }

    });


  }

  confirmDelete(deleteData) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

}
