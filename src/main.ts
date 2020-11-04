import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

document.write('<script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyBR-vhCsLqzlnEFuIcQirGNZZtIW9DuMhs&libraries=places"></script>');

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));

