import { Component, OnInit } from '@angular/core';
import { ResourceCategoryListService } from './resource-category-list.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ResourceCategoryDto } from './resource-categoryDto';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from '../user/user.service';
import { Constants } from '../app.constants';
import { Title } from '@angular/platform-browser';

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
  Type: number;
  deleteConfirm: boolean = false;
  nameExist: boolean = false;
  itemTobeDeleted: any;
  resourceCategoryTypes: any[] = [];
  isCaseManagement: boolean = false;
  public categoryInfo = new ResourceCategoryDto;
  isCategoryFromSystem: boolean = false;
  resourceCategoryFromSystemId: number = 0;
  delete_content_name: string;
  public currentpage: any;
  temp_type: number;

  constructor(private resourceCategory: ResourceCategoryListService,
    private modalService: NgbModal,
    private notifier: NotifierService,
    private translateOrgSpecific: TranslateOrgSpecificPipe,
    private userService: UserService,
    private titleService: Title) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("ResourceCategories") + " | "+this.translateOrgSpecific.transform("PageTitle"));

    this.checkCaseManagementOrgansation();
    this.getResourceCategoryTypeList();
    this.getResourceCategoryList();
  }

  checkCaseManagementOrgansation() {
    if (this.userService.CurrentUser) {
      if (this.userService.CurrentUser.isCaseManagement) {
        this.isCaseManagement = true
      }
    }
    else {
      let userLoaded = this.userService.userInfoLoaded.subscribe(info => {
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.isCaseManagement)
            this.isCaseManagement = true
          userLoaded.unsubscribe();
        }
      })
    }
  }

  getResourceCategoryList() {
    this.resourceCategory.getResourcecategoryList().subscribe((list: any) => {
      if (list) {
        this.resourceCategoryList = list;
      }
    });
  }

  getResourceCategoryTypeList() {
    this.resourceCategory.getResourceCategoryTypeList().subscribe((list: any) => {
      if (list) {
        this.resourceCategoryTypes = list;
        let found = this.resourceCategoryTypes.find(ele => ele.value == Constants.InternalDocType);
        if (!this.isCaseManagement) {
          this.Type = found.codeId;
        }
      }
    });
  }

  open(content) {
    this.deleteConfirm = false;
    this.categoryName = "";
    this.description = "";
    if (this.isCaseManagement) {
      this.Type = undefined;
    }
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
    this.Type = info.type;
    this.temp_type = info.type;
    this.isCategoryFromSystem = info.isCategoryFromSystem;
    this.resourceCategoryFromSystemId = info.resourceCategoryFromSystemId;
    this.nameExist = false;
    this.modalService.open(content, { centered: true }).result.then((result) => {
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
    this.categoryInfo.type = this.Type;
    this.resourceCategory.checkCategoryNameExist(this.categoryInfo).subscribe((res: any) => {
      if (res == true) {
        this.nameExist = true;
        this.categoryName = "";
      }
      else {
        this.resourceCategory.saveResourceCategory(this.categoryInfo).subscribe((res: any) => {
          this.modalService.dismissAll();
          this.notifier.notify('success', this.translateOrgSpecific.transform("ResourceCategorySaved"));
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
      this.categoryInfo.type = this.Type;
      this.categoryInfo.isCategoryFromSystem = this.isCategoryFromSystem;
      this.categoryInfo.resourceCategoryFromSystemId = this.resourceCategoryFromSystemId;
      this.resourceCategory.checkCategoryNameExist(this.categoryInfo).subscribe((res: any) => {
        if (res == true) {
          this.nameExist = true;
          this.categoryName = "";
        }
        else {
          this.resourceCategory.saveResourceCategory(this.categoryInfo).subscribe((res: any) => {
            this.modalService.dismissAll();
            this.notifier.notify('success', this.translateOrgSpecific.transform("ResourceCategorySaved"));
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
          if (res == true) {
            this.notifier.notify('error', this.translateOrgSpecific.transform("ResourceCategoryCannotdelete"));
          }
          else if (res.status == 'failed') {
            this.notifier.notify('error', this.translateOrgSpecific.transform("ResourceCategoryUsedInCategory"));
          }
          else {
            this.notifier.notify('success', this.translateOrgSpecific.transform("ResourceCategoryDeleted"))
          }
          this.deleteConfirm = false;
          this.getResourceCategoryList();
        });
      }
    });
  }

  confirmDelete(deleteData) {
    this.delete_content_name = "(" + deleteData.categoryName + ") ?";
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  typeChange(event){
    this.categoryInfo.resourceCategoryId = this.resource_id;
    if(this.resource_id > 0){
      this.resourceCategory.checkCategorylinked(this.categoryInfo).subscribe((res: any) => {
        if (res == true) {
         // this.deleteConfirm = false;
          this.notifier.notify('error', this.translateOrgSpecific.transform("CategoryTypeCannotChange"));
          this.Type = this.temp_type;
        }
      });
    }
  }

}
