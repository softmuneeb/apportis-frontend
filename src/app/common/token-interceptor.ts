import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { UserService } from '../user/user.service';
import { Observable, throwError } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Injectable({
  providedIn: 'root'
})
export class TokenInterceptor implements HttpInterceptor {

  private spinnerCount: number = 0;

  excludeHosts: any[] = [
    "maps.googleapis.com"
  ]

  constructor(private userService: UserService, private spinnerService: Ng4LoadingSpinnerService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.spinnerCount += 1;
    this.spinnerService.show();

    const token = sessionStorage.getItem('AuthToken');

    if(token && token != null && !this.excludeHosts.includes(this.parseHostname(request.url))){
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    return next.handle(request)
      .pipe(
        tap(event => {
          if(event instanceof HttpResponse){
            this.spinnerCount -= 1;
            if(this.spinnerCount == 0){
              this.spinnerService.hide();
            }
          }
        }, err => {
          if( err instanceof HttpErrorResponse){
            this.spinnerCount -= 1;
            if(this.spinnerCount == 0){
              this.spinnerService.hide();
            }
          }
        }),
      );
  }

  // returns the hostname of the url passed.
  parseHostname(url: string){
    var match = url.match(/:\/\/(www[0-9]?\.)?(.[^/:]+)/i);
    if (match != null && match.length > 2 && typeof match[2] === 'string' && match[2].length > 0) {
    return match[2];
    }
    else {
        return null;
    }
  }
}
