import { Router } from '@angular/router';
import { Component } from '@angular/core';

@Component({
  selector: 'app-document-upload',
  standalone: true,  
  imports: [],
  templateUrl: './document-upload.html',
  styleUrls: ['./document-upload.css'],   
})
export class DocumentUpload {

  constructor(private router: Router) {}   

  onFileSelect(event: any, type: string) {
    const file = event.target.files[0];
    if (file) {
      console.log(type + " selected:", file.name);
    }
  }

  submitDocuments() {
    this.router.navigate(['/success']);   
  }
}
