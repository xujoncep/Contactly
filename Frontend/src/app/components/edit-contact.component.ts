import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../services/contact.service';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Contact } from '../models/contact';

@Component({
  selector: 'app-edit-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <h1 class="h3 mb-4">Edit Contact</h1>
          
          @if (loading) {
            <div class="text-center py-4">
              <div class="spinner-border" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>
            </div>
          } @else if (contact) {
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
                  Update Contact
                </button>
                <a 
                  routerLink="/"
                  class="btn btn-secondary"
                >
                  Cancel
                </a>
              </div>
            </form>
          } @else {
            <div class="text-center py-4">
              <p class="text-muted">Contact not found.</p>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: []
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