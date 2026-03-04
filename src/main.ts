import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { DogGalleryComponent } from './app/components/dog-gallery.component'; 

bootstrapApplication(DogGalleryComponent, appConfig)
  .catch((err) => console.error(err));