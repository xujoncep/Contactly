import React from 'react';

function ContactList({ contacts, onEdit, onDelete }) {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="contact-grid">
      {contacts.map((contact) => (
        <div key={contact.id} className="contact-card" onClick={() => onEdit(contact)}>
          <div className="contact-header">
            <div className="avatar">{getInitials(contact.name)}</div>
            <div className="contact-info">
              <h3>{contact.name}</h3>
              <div className="contact-email">{contact.email}</div>
            </div>
          </div>

          <div className="contact-details">
            <span className="contact-phone">{contact.phone}</span>
            <button
              className="btn btn-danger"
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm('Are you sure you want to delete this contact?')) {
                  onDelete(contact.id);
                }
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ContactList;
