import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
import { Router, RouterModule } from '@angular/router';
import { Contact } from '../../models/contact';

@Component({
  selector: 'app-add-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-lg-8 col-xl-6">
          <div class="card card-angular shadow-sm">
            <div class="card-header bg-white py-4">
              <h1 class="h3 mb-0 fw-semibold text-center">Add New Contact</h1>
            </div>
            <div class="card-body p-4">
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit">
                <div class="mb-4">
                  <label for="fullName" class="form-label fw-medium">Full Name</label>
                  <input 
                    formControlName="fullName" 
                    class="form-control form-control-lg"
                    id="fullName" 
                    type="text" 
                    placeholder="Enter full name">
                  @if (contactForm.get('fullName')?.invalid && contactForm.get('fullName')?.touched) {
                    <div class="text-danger mt-1">
                      <small>Full name is required.</small>
                    </div>
                  }
                </div>
                
                <div class="mb-4">
                  <label for="email" class="form-label fw-medium">Email</label>
                  <input 
                    formControlName="email" 
                    class="form-control form-control-lg"
                    id="email" 
                    type="email" 
                    placeholder="Enter email address">
                  @if (contactForm.get('email')?.invalid && contactForm.get('email')?.touched) {
                    <div class="text-danger mt-1">
                      <small>Please enter a valid email.</small>
                    </div>
                  }
                </div>
                
                <div class="mb-4">
                  <label for="phoneNumber" class="form-label fw-medium">Phone Number</label>
                  <input 
                    formControlName="phoneNumber" 
                    class="form-control form-control-lg"
                    id="phoneNumber" 
                    type="tel" 
                    placeholder="Enter phone number">
                  @if (contactForm.get('phoneNumber')?.invalid && contactForm.get('phoneNumber')?.touched) {
                    <div class="text-danger mt-1">
                      <small>Phone number is required.</small>
                    </div>
                  }
                </div>
                
                <div class="mb-4">
                  <label for="address" class="form-label fw-medium">Address</label>
                  <textarea 
                    formControlName="address" 
                    class="form-control form-control-lg"
                    id="address" 
                    placeholder="Enter address"
                    rows="3"></textarea>
                </div>
                
                <div class="d-flex justify-content-between mt-5">
                  <a 
                    routerLink="/"
                    class="btn btn-angular-secondary btn-lg px-4"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="me-1" viewBox="0 0 16 16">
                      <path fill-rule="evenodd" d="M15 2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2zM0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2zm9.5 0a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1h-3zm-.5 1.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5zM3 4a.5.5 0 0 0 0 1h10a.5.5 0 0 0 0-1H3zm0 2a.5.5 0 0 0 0 1h10a.5.5 0 0 0 0-1H3zm0 2a.5.5 0 0 0 0 1h10a.5.5 0 0 0 0-1H3zm0 2a.5.5 0 0 0 0 1h10a.5.5 0 0 0 0-1H3z"/>
                    </svg>
                    Cancel
                  </a>
                  <button 
                    type="submit" 
                    [disabled]="contactForm.invalid"
                    class="btn btn-angular-primary btn-lg px-4"
                    [class.disabled]="contactForm.invalid"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="me-1" viewBox="0 0 16 16">
                      <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
                    </svg>
                    Add Contact
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 15px;
    }
    .card {
      border: none;
    }
    .form-label {
      font-weight: 500;
      color: var(--angular-dark-blue);
    }
    .form-control {
      border: 1px solid var(--angular-light-gray);
      transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
    }
    .form-control:focus {
      border-color: var(--angular-primary);
      box-shadow: 0 0 0 0.2rem rgba(221, 0, 49, 0.25);
    }
    .form-control-lg {
      padding: 0.5rem 1rem;
      font-size: 1rem;
    }
    .btn {
      padding: 0.5rem 1rem;
      font-size: 1rem;
      border-radius: 0.375rem;
    }
    .btn-lg {
      padding: 0.75rem 1.5rem;
      font-size: 1.1rem;
    }
    textarea {
      resize: vertical;
    }
    h1 {
      color: var(--angular-dark-blue);
    }
  `]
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
    console.log('Form submitted. Valid:', this.contactForm.valid);
    console.log('Form values:', this.contactForm.value);
    console.log('Form errors:', this.contactForm.errors);
    
    if (this.contactForm.valid) {
      const contact: Contact = {
        id: 0, // Will be assigned by the server
        ...this.contactForm.value
      };

      console.log('Sending contact:', contact);
      
      this.contactService.createContact(contact).subscribe({
        next: (response) => {
          console.log('Contact created successfully:', response);
          this.router.navigate(['/']); // Redirect to home page after successful creation
        },
        error: (error) => {
          console.error('Error creating contact:', error);
        }
      });
    } else {
      console.log('Form is invalid. Errors:', this.contactForm.errors);
      // Log individual field statuses
      Object.keys(this.contactForm.controls).forEach(key => {
        const control = this.contactForm.get(key);
        console.log(`${key} - Valid: ${control?.valid}, Touched: ${control?.touched}, Value:`, control?.value);
      });
    }
  }
}