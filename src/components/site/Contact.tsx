import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Clock, Loader2, Mail, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  buildMailto,
  contactSchema,
  submitEnquiry,
  type ContactData,
  type ContactInput,
} from "@/lib/contact";
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact-details";
import { PACKAGES, type PackageName } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

type Field = keyof ContactInput;
type Errors = Partial<Record<Field, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; data: ContactData };

const EMPTY = { name: "", business: "", email: "", phone: "", message: "" };

const fieldClass =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40 aria-[invalid=true]:border-destructive";

export function Contact({
  pkg,
  onPkgChange,
}: {
  pkg: PackageName;
  onPkgChange: (pkg: PackageName) => void;
}) {
  const [values, setValues] = useState(EMPTY);
  const [honey, setHoney] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const sending = status.kind === "sending";

  const set = (key: keyof typeof values) => (v: string) => {
    setValues((s) => ({ ...s, [key]: v }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const resetForm = () => {
    setValues(EMPTY);
    setHoney("");
    setAgree(false);
    onPkgChange("Not sure yet");
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const result = contactSchema.safeParse({ ...values, pkg, agree });
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const k = issue.path[0] as Field;
        if (!next[k]) next[k] = issue.message;
      }
      setErrors(next);
      document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setErrors({});

    // Honeypot filled in: almost certainly a bot. Pretend it worked, send nothing.
    if (honey.trim()) {
      resetForm();
      setStatus({ kind: "success" });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      await submitEnquiry(result.data);
      resetForm();
      setStatus({ kind: "success" });
    } catch {
      setStatus({ kind: "error", data: result.data });
    }
  }

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow-badge mb-5">
            <span className="sign-right inline-block h-3 w-5 bg-highlight" aria-hidden="true" />
            Get a quote
          </p>
          <h2 className="text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
            Get a free website quote
          </h2>
          <p className="mt-4 flex gap-2 text-base leading-relaxed text-muted-foreground md:text-lg">
            <Clock className="mt-1.5 h-4 w-4 shrink-0 text-signal-text" aria-hidden="true" />
            Tell me about your business and you'll get a fixed quote within one working day,
            wherever you are in Kenya.
          </p>

          <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
            <h3 className="text-lg leading-snug text-foreground">
              Prefer to talk? Call or WhatsApp{" "}
              <span className="whitespace-nowrap text-signal-text">{PHONE_DISPLAY}</span>
            </h3>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="signal" size="xl">
                <a href={PHONE_TEL}>
                  <Phone aria-hidden="true" />
                  Call now
                </a>
              </Button>
              <Button asChild variant="outlineLight" size="xl">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon aria-hidden="true" />
                  WhatsApp me
                </a>
              </Button>
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-primary underline-offset-4 hover:text-signal-text"
            >
              <Mail className="h-4 w-4 text-signal-text" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form
            noValidate
            onSubmit={onSubmit}
            aria-busy={sending}
            className="relative space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            {status.kind === "success" && (
              <div
                role="status"
                className="flex gap-3 rounded-lg border border-primary/50 bg-background p-4 text-sm text-foreground"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-signal-text" aria-hidden="true" />
                <p>Thanks! Your enquiry has been sent. You'll hear back within one working day.</p>
              </div>
            )}
            {status.kind === "error" && (
              <div
                role="alert"
                className="flex gap-3 rounded-lg border border-destructive/60 bg-background p-4 text-sm text-foreground"
              >
                <AlertCircle className="h-5 w-5 shrink-0 text-signal-text" aria-hidden="true" />
                <p>
                  Sorry, your enquiry couldn't be sent just now. Please try again, or{" "}
                  <a
                    href={buildMailto(CONTACT_EMAIL, status.data)}
                    className="font-semibold underline decoration-primary underline-offset-4 hover:text-signal-text"
                  >
                    email it to {CONTACT_EMAIL}
                  </a>{" "}
                  with your details already filled in. You can also{" "}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline decoration-primary underline-offset-4 hover:text-signal-text"
                  >
                    WhatsApp me
                  </a>{" "}
                  or call {PHONE_DISPLAY}.
                </p>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="name"
                label="Your name"
                value={values.name}
                onChange={set("name")}
                error={errors.name}
                autoComplete="name"
              />
              <TextField
                id="business"
                label="Business name"
                value={values.business}
                onChange={set("business")}
                error={errors.business}
                autoComplete="organization"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="phone"
                label="Phone number"
                type="tel"
                value={values.phone}
                onChange={set("phone")}
                error={errors.phone}
                autoComplete="tel"
                placeholder="0712 345 678"
              />
              <TextField
                id="email"
                label="Email"
                type="email"
                value={values.email}
                onChange={set("email")}
                error={errors.email}
                autoComplete="email"
                placeholder="you@business.co.ke"
              />
            </div>
            <div>
              <label
                htmlFor="contact-pkg"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Package
              </label>
              <select
                id="contact-pkg"
                name="package"
                value={pkg}
                onChange={(e) => onPkgChange(e.target.value as PackageName)}
                className={cn(fieldClass, "cursor-pointer [color-scheme:dark]")}
              >
                {PACKAGES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Message <span className="text-signal-text">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={(e) => set("message")(e.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                placeholder="e.g. A website for my café in Westlands with our menu and opening hours"
                className={cn(fieldClass, "resize-y")}
                maxLength={2000}
              />
              <FieldError id="message" error={errors.message} />
            </div>

            {/* Honeypot: hidden from people, tempting to bots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="contact-honey">Leave this field empty</label>
              <input
                id="contact-honey"
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="contact-agree"
                className="flex cursor-pointer items-start gap-3 text-sm text-foreground"
              >
                <input
                  id="contact-agree"
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => {
                    setAgree(e.target.checked);
                    if (errors.agree)
                      setErrors((x) => {
                        const next = { ...x };
                        delete next.agree;
                        return next;
                      });
                  }}
                  aria-invalid={!!errors.agree}
                  aria-describedby={errors.agree ? "contact-agree-error" : undefined}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[var(--primary)]"
                />
                <span>
                  I agree to the{" "}
                  <Link to="/terms" className="underline underline-offset-4" target="_blank">
                    terms and conditions
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="underline underline-offset-4" target="_blank">
                    privacy policy
                  </Link>
                  , and to be contacted about my enquiry by phone, WhatsApp or email.
                </span>
              </label>
              <FieldError id="agree" error={errors.agree} />
            </div>

            <Button
              type="submit"
              variant="signal"
              size="xl"
              disabled={sending}
              className="group w-full sm:w-auto"
            >
              {sending ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  Send enquiry
                  <Send
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </>
              )}
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string | undefined;
  type?: string;
  autoComplete?: string | undefined;
  placeholder?: string | undefined;
}) {
  return (
    <div>
      <label htmlFor={`contact-${id}`} className="mb-2 block text-sm font-medium text-foreground">
        {label} <span className="text-signal-text">*</span>
      </label>
      <input
        id={`contact-${id}`}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `contact-${id}-error` : undefined}
        className={fieldClass}
        maxLength={255}
      />
      <FieldError id={id} error={error} />
    </div>
  );
}

function FieldError({ id, error }: { id: string; error?: string | undefined }) {
  if (!error) return null;
  return (
    <p id={`contact-${id}-error`} className="mt-1.5 text-sm text-signal-text">
      {error}
    </p>
  );
}
