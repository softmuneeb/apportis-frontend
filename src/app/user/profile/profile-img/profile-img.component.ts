import { Component, OnInit, NgZone, Output, EventEmitter } from '@angular/core';
import { UserService } from 'src/app/user/user.service';
import { HttpResponse, HttpErrorResponse, HttpHeaders, HttpClient } from '@angular/common/http';
import { UserInfo } from 'src/app/user/UserInfo';
import { Router } from '@angular/router';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-profile-img',
  templateUrl: './profile-img.component.html',
  styleUrls: ['./profile-img.component.css']
})
export class ProfileImgComponent implements OnInit {
  @Output() onUploadChange = new EventEmitter<any>();
  selectedFile: File = null;
  imageUrl: string = "assets/images/profile-icon.png";
  isImageSet: boolean = false;
  public _profileImageUrl: string;

  get profileImageUrl(): any {
    return this._profileImageUrl;
  }
  set profileImageUrl(user: any) {
    this._profileImageUrl = user;
    this.isImageSet = true;
  }

  constructor(private userService: UserService, private router: Router, private zone: NgZone,
    private notifier: NotifierService
  ) {
  }

  ngOnInit() {
  }

  onUpload() {
    this.userService.setProfileImg(this.selectedFile).subscribe((data: any) => {
      this.userService.getProfileImage().subscribe((res: any) => {
        if (res["imageUrl"] != null) {
          this.onUploadSucess(res["imageUrl"]);
        }
      });
    },
      ((err: HttpErrorResponse) => {
      })
    )
  }

  onUploadSucess(imageUrl: string) {
    this.profileImageUrl = imageUrl;
    this.onUploadChange.emit(imageUrl);
    this.userService.imageUrl.next(imageUrl);
  }

  imageClicked() {
    var elem = document.getElementById('profileFile');
    if (elem && document.createEvent) {
      var evt = document.createEvent("MouseEvents");
      evt.initEvent("click", true, false);
      elem.dispatchEvent(evt);
    }
  }

  fileChanged(files, e) {
    var _the = this;
    var mimeType = files[0].type;
    if (mimeType.match(/image\/*/) == null) {
      this.notifier.notify('error', 'The type of the uploaded file should be an image !');
    }
    else {

      if (files && files[0]) {
        //2MB checking
        if (files[0].size < 2097152) {
          var reader = new FileReader();
          reader.onload = function (e: any) {
            _the.isImageSet = true;
            _the.imageUrl = e.target.result;
          }
          reader.readAsDataURL(files[0]);
          this.selectedFile = files[0];
          this.isImageSet = true;
          this.onUpload();
        }
        else {
          console.log("Image size error");
          this.notifier.notify('error', 'Failed to upload an image. The image maximum size is 2MB !');

        }
      }
    }
  }

}
