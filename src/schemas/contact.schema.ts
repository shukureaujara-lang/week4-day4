import { z } from "zod";

const nigerianPhoneRegex = /^0[789][01]\d{8}$/;

export const contactSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must not exceed 60 characters"),
  phone: z.string().regex(
    nigerianPhoneRegex,
    "Enter a valid Nigerian phone number, e.g. 08012345678"
  ),
  email: z.string().email("Enter a valid email").optional()
});

export const createContactSchema = contactSchema;

export const updateContactSchema = contactSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  );
