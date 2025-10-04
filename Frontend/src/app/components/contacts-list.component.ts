import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContactService } from '../services/contact.service';
import { Contact } from '../models/contact';

@Component({
  selector: 'app-contacts-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h1 class="h3">Contacts</h1>
        <a 
          routerLink="/add-contact" 
          class="btn btn-primary"
        >
          Add Contact
        </a>
      </div>

      <div class="card">
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (contact of contacts; track contact.id) {
                <tr>
                  <td>{{ contact.fullName }}</td>
                  <td>{{ contact.email }}</td>
                  <td>{{ contact.phoneNumber }}</td>
                  <td>{{ contact.address }}</td>
                  <td>
                    <button 
                      (click)="deleteContact(contact.id)" 
                      class="btn btn-sm btn-outline-danger me-2"
                    >
                      Delete
                    </button>
                    <a 
                      [routerLink]="['/edit-contact', contact.id]" 
                      class="btn btn-sm btn-outline-primary"
                    >
                      Edit
                    </a>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="5" class="text-center">
                    No contacts found.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ContactsListComponent implements OnInit {
  contacts: Contact[] = [];

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.contactService.getContacts().subscribe({
      next: (contacts) => {
        this.contacts = contacts;
      },
      error: (error) => {
        console.error('Error loading contacts:', error);
      }
    });
  }

  deleteContact(id: number): void {
    if (confirm('Are you sure you want to delete this contact?')) {
      this.contactService.deleteContact(id).subscribe({
        next: () => {
          this.loadContacts(); // Reload the list after deletion
        },
        error: (error) => {
          console.error('Error deleting contact:', error);
        }
      });
    }
  }
}