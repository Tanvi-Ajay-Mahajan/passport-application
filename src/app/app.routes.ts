import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Welcome } from './welcome/welcome';
import { ContactDetails } from './contact-details/contact-details';
import { DocumentUpload } from './document-upload/document-upload';
import { Success } from './success/success';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path : 'welcome' , component: Welcome},
  { path : 'contact' , component: ContactDetails},
  { path : 'upload' , component: DocumentUpload},
  { path : 'success' , component: Success }

];
