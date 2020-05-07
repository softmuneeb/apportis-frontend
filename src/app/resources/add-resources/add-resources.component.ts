import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AdminService } from 'src/app/user/admin.service';
import { ResourcesService } from '../resources.service';
import { docinfo } from '../docinfo';

@Component({
  selector: 'app-add-resources',
  templateUrl: './add-resources.component.html',
  styleUrls: ['./add-resources.component.css']
})
export class AddResourcesComponent implements OnInit {

  selectedFile: File = null;
  clinicList: any;
  categoryList: any;
  public resourceInfo = new docinfo;
  resourceDetails: any;
  constructor(private modalService: NgbModal,
    private router: Router,
    public activeModal: NgbActiveModal,
    public adminService: AdminService,
    private resourceService: ResourcesService,
  ) { }

  // below code for file upload  
  fileUrl: string = "";
  isFileSet: boolean = false;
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
    this.getClinicList();
    this.getCategoryList();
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
        console.log("clist", this.clinicList);
      });
  }
  //to get list of category 
  getCategoryList() {
    this.resourceService.getCategoryList().subscribe((list: any) => {
      this.categoryList = list;
    });

  }

  //submit to api
  saveResources() {
    this.resourceInfo.resourceFile = this.selectedFile;
    this.resourceService.saveResource(this.resourceInfo).subscribe((list: any) => {
      this.resourceDetails = list;
      this.closeModal();
    });

  }

  // file event: for convert  file to  url format
  fileChanged(files, e) {
    var _the = this;
    if (files && files[0]) {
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

  }


}
