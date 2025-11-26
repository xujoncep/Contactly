const API_URL = 'https://localhost:9198/api/Contacts';

export const getContacts = async () => {
  const response = await fetch(API_URL);
  return await response.json();
};

export const createContact = async (contact) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(contact),
  });
  return await response.json();
};

export const updateContact = async (id, updatedContact) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedContact),
  });
  // The API returns 204 No Content on success, so we return the updated contact manually or handle accordingly.
  // However, the UI expects a return value. Let's return the updatedContact if successful.
  if (response.ok) {
      return updatedContact;
  }
  throw new Error('Failed to update contact');
};

export const deleteContact = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (response.ok) {
      return { id };
  }
  throw new Error('Failed to delete contact');
};

