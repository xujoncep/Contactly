import React, { useState, useEffect } from 'react';
import './App.css';
import ContactList from './ContactList';
import ContactForm from './ContactForm';
import { getContacts, createContact, updateContact, deleteContact } from './api';

function App() {
  const [contacts, setContacts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    const data = await getContacts();
    setContacts(data);
  };

  const handleCreate = async (contact) => {
    await createContact(contact);
    fetchContacts();
    setIsModalOpen(false);
  };

  const handleUpdate = async (contact) => {
    await updateContact(contact.id, contact);
    fetchContacts();
    setIsModalOpen(false);
    setSelectedContact(null);
  };

  const handleDelete = async (id) => {
    await deleteContact(id);
    fetchContacts();
  };

  const openModal = (contact = null) => {
    setSelectedContact(contact);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedContact(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Contactly</h1>
        <button onClick={() => openModal()} className="create-btn">Create Contact</button>
      </header>
      <main>
        <ContactList contacts={contacts} onEdit={openModal} onDelete={handleDelete} />
      </main>
      {isModalOpen && (
        <ContactForm
          contact={selectedContact}
          onSave={selectedContact ? handleUpdate : handleCreate}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;
