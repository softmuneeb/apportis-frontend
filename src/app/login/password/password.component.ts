import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/user/user.service';

@Component({
  selector: 'app-password',
  templateUrl: './password.component.html',
  styleUrls: ['./password.component.css']
})
export class PasswordComponent implements OnInit {

  token: string;
  decryptedToken: string;

  constructor(private router: Router
    , private route: ActivatedRoute
    , private userService: UserService) { }

  ngOnInit(): void {
    this.route.params.subscribe(param => {
      if (param['token']) {
        this.token = param['token'];
        this.userService.getToken(this.token).subscribe((data: any) => {
          this.router.navigate(['newpassword'], { queryParams: { token: data.token } });
        });
      }
    });
  }

}
