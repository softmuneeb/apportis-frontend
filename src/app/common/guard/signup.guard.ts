import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { OrgService } from 'src/app/organization/org.service';
import { UserService } from 'src/app/user/user.service';

@Injectable({
  providedIn: 'root'
})
export class SignupGuard implements CanActivate {
  constructor(private userService: UserService, private router: Router, private orgservice: OrgService) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    var url = window.location.hostname;
    var cname = { "cname": url }
    if (this.userService.isCaseManagement != undefined && this.userService.isCaseManagement) {
      return true;
    }
    else {
      this.router.navigate(["/not-found"]);
      return false;
    }
    return true;
  }

}
