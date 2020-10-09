import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AdminService } from 'src/app/user/admin.service';
import { ResourceCategoryListService } from 'src/app/resource-category-list/resource-category-list.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { NotifierService } from 'angular-notifier';
import { participantdocinfo } from '../participantdocinfo';
import { MyLibraryService } from '../my-library.service';

@Component({
  selector: 'app-participant-library-add-docs',
  templateUrl: './participant-library-add-docs.component.html',
  styleUrls: ['./participant-library-add-docs.component.css']
})

export class ParticipantLibraryAddDocsComponent implements OnInit {

  @Input() public id;
  @Input() public userId;


  selectedFile: File = null;
  clinicList: any;
  categoryList: any;
  Heading: string = this.orgSpecificPipe.transform("AddDoc");
  public resourceInfo = new participantdocinfo;
  resourceDetails: any;
  resourceDetailsById: any = [];
  resourceTypeList: any[] = [];
  filetypes: string[] = ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'jpg', 'jpeg', 'png', 'pdf', 'mp4'];
  constructor(private modalService: NgbModal,
    private router: Router,
    public activeModal: NgbActiveModal,
    public adminService: AdminService,
    private resourceService: MyLibraryService,
    private resourceCategory: ResourceCategoryListService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private notifier: NotifierService
  ) { }

  // below code for file upload  
  fileUrl: string = "";
  isFileSet: boolean = false;
  is_edit: boolean = false;
  public _resourceFileUrl: string;

  get resourceFileUrl(): any {
    return this._resourceFileUrl;
  }
  set resourceFileUrl(user: any) {
    this._resourceFileUrl = user;
    this.isFileSet = true;
  }
  //

  ngOnInit() {

    if (this.userId) {
      this.resourceInfo.clientId = Number(this.userId);
    }
    else {
      this.resourceInfo.clientId = 0;
    }

    if (this.id != null) {
      this.Heading = this.orgSpecificPipe.transform("EditDoc");
      this.is_edit = true;
      this.initilize();
    }
    else {
      this.initilize();
    }


  }

  initilize() {
    this.getCategoryList();

  }
  //closePopup
  closeModal() {
    this.activeModal.close('Modal Closed');
  }


  //to get list of category 
  getCategoryList() {
    this.resourceService.getExternalResourcecategory().subscribe((list: any) => {
      this.categoryList = list;
      if (this.id > 0) {
        this.getDetails(this.id);
      }
    });

  }

  //submit to api
  saveResources(rid?) {


    if (rid != null) {
      this.resourceService.updateParticipantDocs(rid, this.resourceInfo).subscribe((list: any) => {
        this.resourceDetails = list;
        this.closeModal();
      });
    }
    else {
      this.resourceInfo.resourceFile = this.selectedFile;
      this.resourceService.saveParticipantDocs(this.resourceInfo).subscribe((list: any) => {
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
    this.resourceService.editClientDoc(r_id).subscribe((details: any) => {
      this.resourceDetailsById = details;

      if (details) {
        this.resourceInfo.documentTitle = details.documentTitle;
        this.resourceInfo.description = details.description;
        this.resourceInfo.categoryCd = details.categoryCd;



      }


    });

  }


}


