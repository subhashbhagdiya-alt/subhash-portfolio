import { useEffect, useState, type FormEvent } from "react";
import { profile } from "../data";
import { Section } from "../ui";

const mailto = `mailto:${profile.email}`;
const field =
  "rounded-xl border border-border bg-background/70 px-4 py-3 outline-none focus:border-primary";

function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full border border-border px-6 py-3.5 font-semibold transition-colors hover:bg-secondary"
    >
      <span aria-live="polite">
        {state === "idle" && "Copy email"}
        {state === "copied" && "Email copied"}
        {state === "failed" && "Select the address to copy"}
      </span>
    </button>
  );
}

type Status = { type: "success" | "error"; message: string };

/** Saves messages to the Supabase contact_messages table. */
function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("website") ?? "").trim()) return;
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      setStatus({
        type: "error",
        message: "Contact form is temporarily unavailable. Please email directly.",
      });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) throw new Error("Contact submission failed");
      form.reset();
      setStatus({
        type: "success",
        message: "Message sent successfully. Thank you for reaching out!",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Message could not be sent. Please try again or email directly.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="glass tone cap relative overflow-hidden rounded-3xl p-6 sm:p-10"
    >
      <p className="mb-6 max-w-xl text-lg text-muted-foreground">
        Have an idea, a question or a project to talk about? Send me a message.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Your name
          <input
            name="name"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            className={field}
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email address
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={field}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="mt-4 grid gap-2 text-sm font-medium">
        Message
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          className={`resize-y ${field}`}
          placeholder="Write your message..."
        />
      </label>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10000px] h-px w-px overflow-hidden"
      >
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button
        type="submit"
        disabled={sending}
        className="mt-5 rounded-full bg-[image:var(--gradient-neon)] px-7 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-neon)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? "Sending..." : "Send message"}
      </button>
      {status && (
        <p
          role="status"
          aria-live="polite"
          className={`mt-4 text-sm ${status.type === "success" ? "text-live" : "text-destructive"}`}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}

export function Contact() {
  return (
    <Section
      id="contact"
      icon="mail"
      title="Let’s connect."
      intro="Use the form, or write to me by email."
    >
      <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
        <ContactForm />
        <div className="glass tone cap rounded-3xl p-6 sm:p-9">
          <h3 className="font-display text-xl font-bold">Other ways to connect</h3>
          <p className="mt-5 break-words font-semibold">
            <a href={mailto} className="text-primary hover:underline">
              {profile.email.split("@")[0]}
              <wbr />@{profile.email.split("@")[1]}
            </a>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={`${mailto}?subject=${encodeURIComponent("Hello from your portfolio")}`}
              className="rounded-full border border-primary bg-primary/10 px-6 py-3.5 font-semibold"
            >
              Send an email
            </a>
            <CopyEmail />
          </div>
          <dl className="mt-6 grid gap-4">
            {profile.socialLinks.map((link) => (
              <div key={link.label} className="rounded-2xl border border-border p-5">
                <dt className="text-sm font-semibold">{link.label}</dt>
                <dd className="mt-1 text-sm">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="break-all text-primary hover:underline"
                  >
                    {link.url.replace(/^https?:\/\//, "")}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-muted-foreground">
            Messages are submitted to the portfolio contact inbox. Please do not include passwords,
            financial details or other sensitive information.
          </p>
        </div>
      </div>
    </Section>
  );
}
