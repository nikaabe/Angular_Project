import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-business',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './business.html',
  styleUrl: './business.css'
})
export class Business {
  contactForm: FormGroup;
  activeFaq: number | null = null;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.pattern(/^\+?\d{9,15}$/)],
      companyName: ['', Validators.required],
      companySize: ['', Validators.required],
      numberOfBikes: ['', [Validators.required, Validators.min(1)]],
      howHelp: ['']
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Lease request submitted:', this.contactForm.value);
      alert('Request sent successfully!');
      this.contactForm.reset();
    }
  }

  toggleFaq(index: number) {
    this.activeFaq = this.activeFaq === index ? null : index;
  }
}