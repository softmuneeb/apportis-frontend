import { Component, OnInit, NgZone } from '@angular/core';
import { UserService } from 'src/app/user/user.service';
import { HttpResponse, HttpErrorResponse, HttpHeaders, HttpClient } from '@angular/common/http';
import { UserInfo } from 'src/app/user/UserInfo';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-img',
  templateUrl: './profile-img.component.html',
  styleUrls: ['./profile-img.component.css']
})
export class ProfileImgComponent implements OnInit {

  selectedFile: File = null;
  imageUrl: string = "https://via.placeholder.com/150";
  isImageSet: boolean = false;
  public profileImageUrl: string;

  constructor(private userService: UserService, private router: Router, private zone: NgZone) {
  }

  ngOnInit() {
    // if (this.userService.CurrentUser == null) {
    //   this.userService.getUserInfo().subscribe(
    //     (data: any) => {
    //       this.userService.CurrentUser = data;
    //       this.getUserImage();
    //     },
    //   )
    // }
    // else {
    //   this.getUserImage()
    // }
    //this.getUserImage();
    this.profileImageUrl = "assets/images/profile-icon.png";
  }

  onFileSelected(event) {
    //this.selectedFile = event.target.files[0];
  }

  onUpload() {
    this.userService.setProfileImg(this.selectedFile).subscribe((data: any) => {
      debugger;
      this.onUploadSucess(data["imageUrl"]);
    },
      ((err: HttpErrorResponse) => {
      })
    )
  }

  onUploadSucess(imageUrl: string) {
    this.imageUrl = imageUrl;
    window.alert("Your profile image has been updated!")
    window.location.reload();
  }

  getUserImage() {
    debugger;
    this.userService.getProfileImage(this.userService.CurrentUser.apportis_user_id).subscribe((data: any) => {
      if (data["imageUrl"] != null) {
        this.imageUrl = data["imageUrl"];
        this.isImageSet = true;
      } else {
        this.imageUrl = "https://via.placeholder.com/150";
      }
    });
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
    if (files && files[0]) {
        //2MB checking
        if (files[0].size < 2097152) {
            var reader = new FileReader();
            reader.onload = function (e: any) {
                _the.isImageSet = true;
                _the.imageUrl = e.target.result;
            }
            reader.readAsDataURL(files[0]);
            this.selectedFile =files[0];
        }
        else {
            console.log("Image size error");
        }
    }
}

}
