import { Router } from "express";
import {
  getContacts,
  getContact,
  createContact,
  editContact,
  deleteContact
} from "../controllers/contact.controller";
import { validate } from "../middleware/validate";
import {
  createContactSchema,
  updateContactSchema
} from "../schemas/contact.schema";

const router = Router();

router.get("/", getContacts);
router.get("/:id", getContact);
router.post("/", validate(createContactSchema), createContact);
router.patch("/:id", validate(updateContactSchema), editContact);
router.delete("/:id", deleteContact);

export default router;
