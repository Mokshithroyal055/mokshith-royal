import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send, TriangleAlert } from "lucide-react";
import { useState, type FormEvent } from "react";

import { contactSchema } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";
import { cn } from "@/lib/utils";

type Field = "name" | "email" | "message";
const empty = { name: "", email: "", message: "", trap: "" };

const fieldClass =
  "w-full rounded-xl border border-input bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-brand-purple focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-hidden aria-invalid:border-destructive";

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const send = useServerFn(sendContactMessage);
  const mutation = useMutation({
    mutationFn: async (input: typeof empty) => {
      const result = await send({ data: input });
      if (!result.ok) throw new Error("not saved");
    },
    onSuccess: () => setValues(empty),
  });

  const set = (field: Field | "trap", value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (field !== "trap") setErrors((e) => ({ ...e, [field]: undefined }));
    if (mutation.isSuccess || mutation.isError) mutation.reset();
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(values);
  };

  const field = (name: Field, label: string, input: (props: Record<string, unknown>) => React.ReactNode) => (
    <div className="grid gap-2 text-left">
      <label htmlFor={`contact-${name}`} className="text-sm font-medium">
        {label}
      </label>
      {input({
        id: `contact-${name}`,
        name,
        value: values[name],
        "aria-invalid": errors[name] ? true : undefined,
        "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
        className: fieldClass,
      })}
      {errors[name] && (
        <p id={`contact-${name}-error`} className="text-sm text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="glass grid gap-5 rounded-3xl p-6 sm:p-8">
      <h3 className="text-left text-xl font-semibold">Send a message</h3>
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", (p) => (
          <input
            {...p}
            type="text"
            autoComplete="name"
            maxLength={100}
            placeholder="Your name"
            onChange={(e) => set("name", e.target.value)}
          />
        ))}
        {field("email", "Email", (p) => (
          <input
            {...p}
            type="email"
            autoComplete="email"
            maxLength={255}
            placeholder="you@example.com"
            onChange={(e) => set("email", e.target.value)}
          />
        ))}
      </div>
      {field("message", "Message", (p) => (
        <textarea
          {...p}
          rows={5}
          maxLength={2000}
          placeholder="Write your message"
          onChange={(e) => set("message", e.target.value)}
        />
      ))}
      {/* Hidden from people; filled only by bots. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Company
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={values.trap}
            onChange={(e) => set("trap", e.target.value)}
          />
        </label>
      </div>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={mutation.isPending}
          className={cn(
            "bg-gradient-brand shadow-glow inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden active:scale-[0.98]",
            mutation.isPending && "cursor-wait opacity-70 hover:translate-y-0",
          )}
        >
          <Send className="size-4" />
          {mutation.isPending ? "Sending…" : "Send Message"}
        </button>
        <div aria-live="polite" className="min-w-0 text-left text-sm">
          {mutation.isSuccess && (
            <p role="status" className="flex items-center gap-2 text-brand-cyan">
              <CheckCircle2 className="size-4 shrink-0" />
              Your message was sent. Thank you for reaching out.
            </p>
          )}
          {mutation.isError && (
            <p role="alert" className="flex items-center gap-2 text-destructive">
              <TriangleAlert className="size-4 shrink-0" />
              Your message could not be sent. Please try again.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
