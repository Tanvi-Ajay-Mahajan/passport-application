import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact-details',
  standalone: true,
  imports: [FormsModule , RouterLink],
  templateUrl: './contact-details.html',
  styleUrls: ['./contact-details.css']
})
export class ContactDetails {

  user = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };

  submitForm() {
    console.log("Form Data:", this.user);
    alert("Form Submitted Successfully!");
  }
}
