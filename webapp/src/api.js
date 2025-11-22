// In-memory data store
let contacts = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '123-456-7890' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '098-765-4321' },
];
let nextId = 3;

export const getContacts = async () => {
  return [...contacts];
};

export const createContact = async (contact) => {
  const newContact = { ...contact, id: nextId++ };
  contacts.push(newContact);
  return newContact;
};

export const updateContact = async (id, updatedContact) => {
  contacts = contacts.map(c => c.id === id ? { ...c, ...updatedContact } : c);
  return updatedContact;
};

export const deleteContact = async (id) => {
  contacts = contacts.filter(c => c.id !== id);
  return { id };
};
