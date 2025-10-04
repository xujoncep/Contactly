import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContactsListComponent } from './components/contacts-list.component';
import { AddContactComponent } from './components/add-contact.component';
import { EditContactComponent } from './components/edit-contact.component';

const routes: Routes = [
  { path: '', component: ContactsListComponent },
  { path: 'add-contact', component: AddContactComponent },
  { path: 'edit-contact/:id', component: EditContactComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' } // Wildcard route for 404 pages
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
