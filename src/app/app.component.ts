import { Component, OnInit } from '@angular/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { Router, RouteConfigLoadStart, RouteConfigLoadEnd, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  template: string;
  constructor(private loadingSpinner: Ng4LoadingSpinnerService
            ,private router: Router) { }

  ngOnInit(): void {
    this.router.events.subscribe(event => {
      // To show loading spinner, while lazy loading modules
      if (event instanceof RouteConfigLoadStart) {
        this.loadingSpinner.show();
      } else if (event instanceof RouteConfigLoadEnd) {
        this.loadingSpinner.hide();
      }
      // To send event to Google Analytics
      if (event instanceof NavigationEnd) {
        (<any>window).ga('set', 'page', event.urlAfterRedirects);
        (<any>window).ga('send', 'pageview');
        window.scrollTo(0,0);
      }
    });
  }
}
