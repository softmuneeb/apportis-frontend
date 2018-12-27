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
    this.getUserImage();

  }

  onFileSelected(event) {
    this.selectedFile = event.target.files[0];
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

}
