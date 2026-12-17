import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact";

// Stores a contact form message, then emails the project's owner about it.
// `ok` is true only once the message is saved.
export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const { name, email, message, trap } = data;
    const id = crypto.randomUUID();
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin
        .from("contact_submissions")
        .insert({ id, name, email, message });
      if (error) {
        console.error("contact form: could not save message", error.message);
        return { ok: false };
      }
    } catch (error) {
      console.error("contact form: could not save message", error);
      return { ok: false };
    }
    if (trap) return { ok: true }; // a bot: stored, not emailed
    await notifyOwner(
      {
        subject: "New portfolio contact message",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    return { ok: true };
  });
