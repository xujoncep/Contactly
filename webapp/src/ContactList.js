import React from 'react';
import './ContactList.css';

const ContactList = ({ contacts, onEdit, onDelete }) => {
  return (
    <div className="contact-list">
      {contacts.map(contact => (
        <div key={contact.id} className="contact-item">
          <div className="contact-details">
            <h3>{contact.name}</h3>
            <p>{contact.email}</p>
            <p>{contact.phone}</p>
          </div>
          <div className="contact-actions">
            <button onClick={() => onEdit(contact)} className="edit-btn">Update</button>
            <button onClick={() => onDelete(contact.id)} className="delete-btn">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;
