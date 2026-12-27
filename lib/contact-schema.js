import * as z from "zod";

// The values are the sales agent's own choices, change them only together with it.
export const budgetOptions = [
  ["Allocated", "Budget approved"],
  ["Planned", "Budget planned"],
  ["No budget", "No budget yet"],
];

export const timelineOptions = [
  ["Immediate", "Immediately"],
  ["1-3 months", "Within 1 to 3 months"],
  ["3-6 months", "Within 3 to 6 months"],
  ["6+ months", "After 6 months"],
];

const choice = (options) =>
  z
    .enum(options.map(([value]) => value))
    .optional()
    .catch(undefined);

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
  budget: choice(budgetOptions),
  timeline: choice(timelineOptions),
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
