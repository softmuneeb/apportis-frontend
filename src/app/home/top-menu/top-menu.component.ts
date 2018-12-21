import { Component, OnInit } from '@angular/core';
import { UserInfo } from 'src/app/user/UserInfo';
import { UserService } from 'src/app/user/user.service';

@Component({
  selector: 'app-top-menu',
  templateUrl: './top-menu.component.html',
  styleUrls: ['./top-menu.component.css']
})
export class TopMenuComponent implements OnInit {

  userInfo: UserInfo = new UserInfo();
  username: string;

  constructor(private userService: UserService) { }

  ngOnInit() {
    this.userService.getUserInfo().subscribe((info: any) => {
      this.username = info.firstName + ' ' + info.lastName
    });
  }

  checkLogIn() {
    if (localStorage.getItem("username") != null) {
      this.username = localStorage.getItem("username");
      return true;
    }
    return false;
  }

  signOut() {
    localStorage.clear();
  }

}
