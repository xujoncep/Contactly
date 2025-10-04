import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../services/contact.service';
import { Router, RouterModule } from '@angular/router';
import { Contact } from '../models/contact';

@Component({
  selector: 'app-add-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <h1 class="h3 mb-4">Add New Contact</h1>
          
          <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="card p-4">
            <div class="mb-3">
              <label for="fullName" class="form-label">Full Name</label>
              <input 
                formControlName="fullName" 
                class="form-control"
                id="fullName" 
                type="text" 
                placeholder="Full Name">
              @if (contactForm.get('fullName')?.invalid && contactForm.get('fullName')?.touched) {
                <div class="text-danger mt-1">
                  Full name is required.
                </div>
              }
            </div>
            
            <div class="mb-3">
              <label for="email" class="form-label">Email</label>
              <input 
                formControlName="email" 
                class="form-control"
                id="email" 
                type="email" 
                placeholder="Email">
              @if (contactForm.get('email')?.invalid && contactForm.get('email')?.touched) {
                <div class="text-danger mt-1">
                  Please enter a valid email.
                </div>
              }
            </div>
            
            <div class="mb-3">
              <label for="phoneNumber" class="form-label">Phone Number</label>
              <input 
                formControlName="phoneNumber" 
                class="form-control"
                id="phoneNumber" 
                type="tel" 
                placeholder="Phone Number">
              @if (contactForm.get('phoneNumber')?.invalid && contactForm.get('phoneNumber')?.touched) {
                <div class="text-danger mt-1">
                  Phone number is required.
                </div>
              }
            </div>
            
            <div class="mb-3">
              <label for="address" class="form-label">Address</label>
              <textarea 
                formControlName="address" 
                class="form-control"
                id="address" 
                placeholder="Address" 
                rows="3"></textarea>
            </div>
            
            <div class="d-flex justify-content-between">
              <button 
                type="submit" 
                [disabled]="contactForm.invalid"
                class="btn btn-primary"
                [class.disabled]="contactForm.invalid"
              >
                Add Contact
              </button>
              <a 
                routerLink="/"
                class="btn btn-secondary"
              >
                Cancel
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class AddContactComponent {
  contactForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService,
    private router: Router
  ) {
    this.contactForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
      phoneNumber: ['', [Validators.required, Validators.maxLength(20)]],
      address: ['', [Validators.maxLength(200)]]
    });
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      const contact: Contact = {
        id: 0, // Will be assigned by the server
        ...this.contactForm.value
      };

      this.contactService.createContact(contact).subscribe({
        next: () => {
          this.router.navigate(['/']); // Redirect to home page after successful creation
        },
        error: (error) => {
          console.error('Error creating contact:', error);
        }
      });
    }
  }
}