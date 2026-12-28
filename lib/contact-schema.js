import * as z from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(100, { message: "Name is too long." }),
  company: z
    .string()
    .trim()
    .max(150, { message: "Company name is too long." })
    .optional(),
  email: z.email({ message: "Invalid email address." }).max(200),
  phone: z
    .string()
    .trim()
    .min(5, { message: "Phone/WhatsApp is required." })
    .max(50, { message: "Phone number is too long." }),
  material: z
    .string()
    .trim()
    .max(150, { message: "Please keep this under 150 characters." })
    .optional(),
  city: z
    .string()
    .trim()
    .max(80, { message: "City name is too long." })
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, { message: "Message must be at least 10 characters." })
    .max(4000, { message: "Message is too long (4,000 characters at most)." }),
  page: z
    .string()
    .regex(/^\/[\w/-]*$/)
    .max(200)
    .optional()
    .catch(undefined),
  website: z.string().optional(), // hidden field, only bots fill it in
});
