import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Contact } from '../../models/contact';

@Component({
  selector: 'app-edit-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-lg-8 col-xl-6">
          @if (loading) {
            <div class="d-flex justify-content-center align-items-center" style="height: 300px;">
              <div class="text-center">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-2 text-muted">Loading contact...</p>
              </div>
            </div>
          } @else if (contact) {
            <div class="card card-angular shadow-sm">
              <div class="card-header bg-white py-4">
                <h1 class="h3 mb-0 fw-semibold text-center">Edit Contact</h1>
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
                        <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168l10-10zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293l6.5-6.5zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325z"/>
                      </svg>
                      Update Contact
                    </button>
                  </div>
                </form>
              </div>
            </div>
          } @else {
            <div class="d-flex justify-content-center align-items-center" style="height: 300px;">
              <div class="text-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" class="text-muted mb-3" viewBox="0 0 16 16">
                  <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
                  <path fill-rule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
                </svg>
                <p class="text-muted">Contact not found.</p>
                <a routerLink="/" class="btn btn-angular-primary">Back to Contacts</a>
              </div>
            </div>
          }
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
    .spinner-border {
      width: 3rem;
      height: 3rem;
    }
    textarea {
      resize: vertical;
    }
    h1 {
      color: var(--angular-dark-blue);
    }
  `]
})
export class EditContactComponent implements OnInit {
  contactForm: FormGroup;
  contact: Contact | null = null;
  loading = true;

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.contactForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
      phoneNumber: ['', [Validators.required, Validators.maxLength(20)]],
      address: ['', [Validators.maxLength(200)]]
    });
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadContact(id);
  }

  loadContact(id: number): void {
    this.contactService.getContact(id).subscribe({
      next: (contact) => {
        this.contact = contact;
        this.contactForm.patchValue({
          fullName: contact.fullName,
          email: contact.email,
          phoneNumber: contact.phoneNumber,
          address: contact.address
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading contact:', error);
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.contact && this.contactForm.valid) {
      const updatedContact: Contact = {
        ...this.contact,
        ...this.contactForm.value
      };

      this.contactService.updateContact(this.contact.id, updatedContact).subscribe({
        next: () => {
          this.router.navigate(['/']); // Redirect to home page after successful update
        },
        error: (error) => {
          console.error('Error updating contact:', error);
        }
      });
    }
  }
}