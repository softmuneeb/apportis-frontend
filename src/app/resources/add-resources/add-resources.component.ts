import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AdminService } from 'src/app/user/admin.service';
import { ResourcesService } from '../resources.service';
import { docinfo } from '../docinfo';
import { ResourceCategoryListService } from 'src/app/resource-category-list/resource-category-list.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { Constants } from 'src/app/app.constants';
import { NotifierService } from 'angular-notifier';
import { OrgService } from 'src/app/organization/org.service';
import { UserService } from 'src/app/user/user.service';

@Component({
  selector: 'app-add-resources',
  templateUrl: './add-resources.component.html',
  styleUrls: ['./add-resources.component.css']
})
export class AddResourcesComponent implements OnInit {
  @Input() public id;
  @Input() public isResourceFromSystem;
  selectedFile: File = null;
  clinicList: any;
  categoryList: any;
  Heading: string = this.orgSpecificPipe.transform("AddResource");
  public resourceInfo = new docinfo;
  resourceDetails: any;
  resourceDetailsById: any = [];
  resourceTargetList: any[] = [];
  resourceTypeList: any[] = [];
  filetypes: string[] = ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'jpg', 'jpeg', 'png', 'pdf', 'mp4'];
  role: string;
  isSystemAdmin: boolean = true;

  constructor(private modalService: NgbModal,
    private router: Router,
    public activeModal: NgbActiveModal,
    public adminService: AdminService,
    private resourceService: ResourcesService,
    private orgService: OrgService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService,
    private userService: UserService

  ) { }

  // below code for file upload  
  fileUrl: string = "";
  isFileSet: boolean = false;
  is_edit: boolean = false;
  is_externalLink: boolean = false;
  public _resourceFileUrl: string;
  is_university: boolean = false;
  get resourceFileUrl(): any {
    return this._resourceFileUrl;
  }
  set resourceFileUrl(user: any) {
    this._resourceFileUrl = user;
    this.isFileSet = true;
  }
  //

  ngOnInit() {

    this.role = this.userService.CurrentUser.roles[0];
    this.isSystemAdmin = this.role == Constants.sysadmin ? true : false;

    if (this.id != null) {
      this.Heading = this.orgSpecificPipe.transform("EditResource");
      this.is_edit = true;
      this.initilize();
    }
    else {
      this.initilize();
    }



  }
  GetOrgType() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        if (data.organizationType == Constants.University || data.organizationType == Constants.School) {
          this.is_university = true;

        }
        this.getTargetList();

      });
  }

  initilize() {
    this.getClinicList();
    this.getResourceType();
    this.GetOrgType();
  }
  //closePopup
  closeModal() {
    this.activeModal.close('Modal Closed');
  }

  //to get all clinic list for dropdown
  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
        //load target

      });
  }


  getResourceType() {

    this.resourceService.getResourceType().subscribe((list: any) => {
      if(this.isSystemAdmin){
        this.resourceTypeList = list.filter(obj => (obj.value == Constants.Document))
      }
      else{
        this.resourceTypeList = list;
      }
      if (!this.is_edit) {
        var a = this.resourceTypeList.find(e => e.value == Constants.Document)
        this.resourceInfo.type = a.codeId;
      }

    });
  }

  onTypeChange(e) {
    if (e.element.textContent == Constants.Document) {
      this.is_externalLink = false;
    }
    else if (e.element.textContent == Constants.Link) {
      this.is_externalLink = true;

    }

  }

  getTargetList() {
    this.resourceService.getTargetList().subscribe((list: any) => {
      if (list) {
        this.resourceTargetList = list;

      }
      //load category
      this.getCategoryList();
    });

  }

  //to get list of category 
  getCategoryList() {
    this.resourceService.getInternalResourcecategory().subscribe((list: any) => {
      this.categoryList = list;
      if (this.id > 0) {
        this.getDetails(this.id);
      }
    });

  }

  //submit to api
  saveResources(rid?) {
    if (rid != null) {
      if (this.resourceInfo.clinicsNotinAppuser != undefined && this.resourceInfo.clinicsNotinAppuser.length > 0) {
        this.resourceInfo.clinicsNotinAppuser.forEach(element => {
          this.resourceInfo.clinicId.push(element)
        });
      }
      this.resourceService.updateResource(rid, this.resourceInfo).subscribe((list: any) => {
        this.resourceDetails = list;
        this.closeModal();
      });
    }
    else {
      this.resourceInfo.resourceFile = this.selectedFile;
      this.resourceService.saveResource(this.resourceInfo).subscribe((list: any) => {
        this.resourceDetails = list;
        this.closeModal();
      });
    }


  }

  // file event: for convert  file to  url format
  fileChanged(files, e) {
    var _the = this;

    var fileName, fileExtension;

    if (files && files[0]) {

      fileName = files[0].name;
      fileExtension = fileName.replace(/^.*\./, '');
      if (this.filetypes.find(ele => ele == fileExtension)) {
        if (files[0].size < 5242880) {
          var reader = new FileReader();
          reader.onload = function (e: any) {
            _the.fileUrl = e.target.result;
          }
          reader.readAsDataURL(files[0]);
          this.selectedFile = files[0];
          this.isFileSet = true;
          reader.onload = (_event) => {
            this.resourceFileUrl = reader.result;
          }
        }
        else {
          this.notifier.notify('error', 'Failed to upload a file . The file maximum size is 5MB !');

          this.resourceInfo.docUrl = '';

        }
      }

      else {
        this.resourceInfo.docUrl = '';
      }
    }
  }
  getDetails(r_id) {

    this.resourceService.editResource(r_id,this.isResourceFromSystem).subscribe((details: any) => {
      this.resourceDetailsById = details;
      
      if (details) {
        this.resourceInfo.documentTitle = details.documentTitle;
        this.resourceInfo.description = details.description;
        this.resourceInfo.clinicId = details.clinicId;
        this.resourceInfo.categoryCd = details.categoryCd;
        this.resourceInfo.targetTypeId = details.targetTypeId;
        this.resourceInfo.clinicsNotinAppuser = details.clinicsNotinAppuser;
        this.resourceInfo.type = details.type;
        this.resourceInfo.externalLink = details.externalLink;
        this.resourceInfo.isResourceFromSystem = this.isResourceFromSystem;
        this.resourceInfo.resourceFromSystemId = details.resourceFromSystemId;
      }
    });

  }


}
