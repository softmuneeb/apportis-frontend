import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormControl } from '@angular/forms';
import { AdminService } from 'src/app/user/admin.service';
import { ResourcesService } from '../resources.service';
import { ResourceInfo } from '../resourceInfo';

@Component({
  selector: 'app-add-resources',
  templateUrl: './add-resources.component.html',
  styleUrls: ['./add-resources.component.css']
})
export class AddResourcesComponent implements OnInit {
  selectedFile: File = null;
  clinicList: any;
  categoryList: any;
  public resourceInfo: ResourceInfo = new ResourceInfo();
  resourceDetails: any;
  constructor(private modalService: NgbModal,
    private router: Router,
    public activeModal: NgbActiveModal,
    public adminService: AdminService,
    private resourceService: ResourcesService,
  ) { }

  imageUrl: string = "assets/logo.png";
  isImageSet: boolean = false;
  public _profileImageUrl: string;

  get profileImageUrl(): any {
      return this._profileImageUrl;
  }
  set profileImageUrl(user: any) {
      this._profileImageUrl = user;
      this.isImageSet = true;
  }

  ngOnInit() {
    this.getClinicList();
    this.getCategoryList();
  }
  closeModal() {
    this.activeModal.close('Modal Closed');
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
        console.log("clist", this.clinicList);
      });
  }
  getCategoryList() {
    this.resourceService.getCategoryList().subscribe((list: any) => {
      this.categoryList = list;
      console.log("resource", list);
    });

  }
  saveResources(){
    debugger;
    console.log("this.selectedFile", this.selectedFile);
    console.log("this.selectedFile", this.resourceInfo);

    this.resourceInfo.resourceFile=this.selectedFile;

    this.resourceService.saveResource(this.resourceInfo).subscribe((list: any) => {
      this.resourceDetails = list;
      console.log("resource", list);
    });

this.closeModal();
  }

  fileChanged(files, e) {
    debugger;
    var _the = this;
    if (files && files[0]) {       
            var reader = new FileReader();
            reader.onload = function (e: any) {
                _the.imageUrl = e.target.result;
            }
            reader.readAsDataURL(files[0]);
            this.selectedFile = files[0];
            this.isImageSet = true;
            reader.onload = (_event) => {
                this.profileImageUrl = reader.result;
            }
}

}}
