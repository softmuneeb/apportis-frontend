import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { UserService } from '../../../app/user/user.service';

@Component({
  selector: 'app-s2a-report',
  templateUrl: './s2a-report.component.html',
  styleUrls: ['./s2a-report.component.css']
})
export class S2AReportComponent implements AfterViewInit {
  @ViewChild('s2aFrame') s2aFrame!: ElementRef<HTMLIFrameElement>;

  constructor(private userService: UserService) {
    this.launchS2A();
  }

  ngAfterViewInit(): void {
    // optional: nothing required here for this pattern
  }

  launchS2A(): void {
    this.userService.launchApp().subscribe((data: any) => {
      if (!data) return;

      const url = `https://demo.screentoaction.com/auth/jwt-login?jwt=${data?.['jwtToken']}`;
      const targetOrigin = 'https://demo.screentoaction.com';

      const sendMessage = () => {
        this.s2aFrame.nativeElement.contentWindow?.postMessage(
          { type: 's2a-login', url },
          targetOrigin
        );

        console.log('message sent');
        
      };

      const iframeEl = this.s2aFrame?.nativeElement;
      if (!iframeEl) return;

      // If the iframe already has a contentWindow, post immediately.
      // Otherwise wait for the iframe to load and then post once.
      if (iframeEl.contentWindow) {
        sendMessage();
      } else {
        iframeEl.addEventListener('load', () => sendMessage(), { once: true });
      }
    });
  }
}
