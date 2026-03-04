import { bootstrapApplication } from '@angular/platform-browser';
import { DogGalleryComponent } from './app/components/dog-gallery.component'; 
import { config } from './app/app.config.server';

const bootstrap = () => bootstrapApplication(DogGalleryComponent, config);

export default bootstrap;