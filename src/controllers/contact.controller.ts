
import type { Request, Response, NextFunction } from "express";

import {
  listContacts,
  findContact,
  addContact,
  updateContact,
  removeContact
} from "../services/contact.service";

// Convert and validate contact ID
const getId = (value: string): number => {
  const id = Number(value);

  if (!Number.isInteger(id) || id < 1) {
    throw new Error(
      "Invalid contact ID. ID must be a positive integer."
    );
  }

  return id;
};

// GET all contacts
export const getContacts = (
  _req: Request,
  res: Response
): void => {
  res.status(200).json({
    data: listContacts()
  });
};

// GET one contact
export const getContact = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const id = getId(String(req.params.id));
    const contact = findContact(id);

    res.status(200).json({
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

// POST create contact
export const createContact = (
  req: Request,
  res: Response
): void => {
  const contact = addContact(req.body);

  res.status(201).json({
    data: contact
  });
};

// PATCH update contact
export const editContact = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const id = getId(String(req.params.id));
    const contact = updateContact(id, req.body);

    res.status(200).json({
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

// DELETE contact
export const deleteContact = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const id = getId(String(req.params.id));
    const contact = removeContact(id);

    res.status(200).json({
      data: contact
    });
  } catch (error) {
    next(error);
  }
};
