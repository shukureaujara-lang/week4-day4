import type { Contact } from "../types";
import { NotFoundError } from "../errors/NotFoundError";

// Temporary in-memory storage. Data resets when the server restarts.
let contacts: Contact[] = [];
let nextId = 1;

export const listContacts = (): Contact[] => contacts;

export const findContact = (id: number): Contact => {
  const contact = contacts.find((item) => item.id === id);

  if (!contact) {
    throw new NotFoundError(`Contact with ID ${id} not found`);
  }

  return contact;
};

export const addContact = (data: Omit<Contact, "id">): Contact => {
  const newContact: Contact = {
    id: nextId++,
    ...data
  };

  contacts.push(newContact);
  return newContact;
};

export const updateContact = (
  id: number,
  data: Partial<Omit<Contact, "id">>
): Contact => {
  const contact = findContact(id);
  Object.assign(contact, data);
  return contact;
};

export const removeContact = (id: number): Contact => {
  const contact = findContact(id);
  contacts = contacts.filter((item) => item.id !== id);
  return contact;
};
