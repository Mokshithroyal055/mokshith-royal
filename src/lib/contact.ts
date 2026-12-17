import { z } from "zod";

// Rules for the contact form, shared by the page and the server.
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email.")
    .max(255, "Email must be 255 characters or fewer.")
    .pipe(z.email("Please enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
