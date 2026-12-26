import { useId, useState, type FormEvent } from "react";
import { contactRequestSchema, PORTFOLIO_PROFILE } from "@vaibhav-portfolio/shared";
import { WaterlineEchoSvg } from "./EditorialIllustrations";

export function ContactSection() {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const honeypotId = useId();

  const [copyStatus, setCopyStatus] = useState<string>("");
  const [showManualEmail, setShowManualEmail] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PORTFOLIO_PROFILE.contact.email);
        setCopyStatus("Email address copied to clipboard.");
        setShowManualEmail(false);
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch {
      setShowManualEmail(true);
      setCopyStatus("Clipboard blocked—copy the address directly below.");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitStatus(null);

    const parsed = contactRequestSchema.safeParse({
      name,
      email,
      message,
      website,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setSubmitStatus({
        type: "error",
        text: "Please fix the highlighted fields below.",
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (body.fieldErrors) {
          setFieldErrors(body.fieldErrors);
        }
        setSubmitStatus({
          type: "error",
          text:
            body.error ??
            `Could not send right now. Your draft is preserved—email ${PORTFOLIO_PROFILE.contact.email}.`,
        });
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      setSubmitStatus({
        type: "success",
        text: body.message ?? "Message saved privately. Thank you for reaching out.",
      });
    } catch {
      setSubmitStatus({
        type: "error",
        text: `Network or API error. Your draft is preserved—please email ${PORTFOLIO_PROFILE.contact.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="section-anchor border-t py-12 md:py-20 lg:py-24"
      style={{ borderColor: "var(--rule)" }}
    >
      <div className="editorial-container">
        <div className="mb-8 md:mb-12">
          <div className="mb-4">
            <WaterlineEchoSvg />
          </div>
          <p
            className="font-mono-label text-xs uppercase tracking-wider mb-2"
            style={{ color: "var(--accent)" }}
          >
            07 / Contact
          </p>
          <h2 className="section-h2" style={{ color: "var(--ink)" }}>
            {PORTFOLIO_PROFILE.contact.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct email & profiles */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm mb-2" style={{ color: "var(--ink-muted)" }}>
                Direct email
              </p>
              <a
                href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
                className="inline-block text-lg md:text-xl font-semibold underline underline-offset-4 break-all"
                style={{ color: "var(--ink)" }}
              >
                {PORTFOLIO_PROFILE.contact.email}
              </a>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center rounded-lg border px-4 py-2 text-sm font-medium cursor-pointer ui-transition"
                  style={{
                    borderColor: "var(--rule)",
                    backgroundColor: "var(--surface)",
                    color: "var(--ink)",
                  }}
                >
                  Copy email
                </button>
              </div>

              <p
                className="mt-2 min-h-[20px] font-mono-label text-xs"
                role="status"
                aria-live="polite"
                style={{ color: "var(--accent)" }}
              >
                {copyStatus}
              </p>

              {showManualEmail && (
                <input
                  type="text"
                  readOnly
                  value={PORTFOLIO_PROFILE.contact.email}
                  onFocus={(e) => e.currentTarget.select()}
                  aria-label="Email address for manual copying"
                  className="mt-2 w-full rounded-lg border px-3 py-2 font-mono-label text-xs"
                  style={{
                    borderColor: "var(--rule)",
                    backgroundColor: "var(--surface)",
                    color: "var(--ink)",
                  }}
                />
              )}
            </div>

            <div className="border-t pt-6" style={{ borderColor: "var(--rule)" }}>
              <p className="text-sm mb-3" style={{ color: "var(--ink-muted)" }}>
                Profiles
              </p>
              <ul className="flex flex-wrap gap-3">
                {[
                  { label: "GitHub", url: PORTFOLIO_PROFILE.contact.github },
                  { label: "LinkedIn", url: PORTFOLIO_PROFILE.contact.linkedin },
                  { label: "LeetCode", url: PORTFOLIO_PROFILE.contact.leetcode },
                ].map((profile) => (
                  <li key={profile.label}>
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium ui-transition"
                      style={{
                        borderColor: "var(--rule)",
                        backgroundColor: "var(--surface)",
                        color: "var(--ink)",
                      }}
                    >
                      <span>{profile.label}</span>
                      <span aria-hidden="true" className="text-xs">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Compact contact form */}
          <div
            className="lg:col-span-7 rounded-xl border p-5 md:p-6"
            style={{
              borderColor: "var(--rule)",
              backgroundColor: "var(--surface)",
            }}
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor={honeypotId}>Website</label>
                <input
                  id={honeypotId}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={nameId}
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: "var(--ink)" }}
                  >
                    Name
                  </label>
                  <input
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? `${nameId}-err` : undefined}
                    className="w-full min-h-[44px] rounded-lg border px-3 py-2 text-sm"
                    style={{
                      borderColor: fieldErrors.name ? "var(--error)" : "var(--rule)",
                      backgroundColor: "var(--bg)",
                      color: "var(--ink)",
                    }}
                  />
                  {fieldErrors.name && (
                    <p
                      id={`${nameId}-err`}
                      className="mt-1 text-xs font-medium"
                      style={{ color: "var(--error)" }}
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={emailId}
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: "var(--ink)" }}
                  >
                    Email
                  </label>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? `${emailId}-err` : undefined}
                    className="w-full min-h-[44px] rounded-lg border px-3 py-2 text-sm"
                    style={{
                      borderColor: fieldErrors.email ? "var(--error)" : "var(--rule)",
                      backgroundColor: "var(--bg)",
                      color: "var(--ink)",
                    }}
                  />
                  {fieldErrors.email && (
                    <p
                      id={`${emailId}-err`}
                      className="mt-1 text-xs font-medium"
                      style={{ color: "var(--error)" }}
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor={messageId}
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: "var(--ink)" }}
                >
                  Message
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  required
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? `${messageId}-err` : undefined}
                  placeholder="Share a role, project idea, or dataset you are working on..."
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                  style={{
                    borderColor: fieldErrors.message ? "var(--error)" : "var(--rule)",
                    backgroundColor: "var(--bg)",
                    color: "var(--ink)",
                  }}
                />
                {fieldErrors.message && (
                  <p
                    id={`${messageId}-err`}
                    className="mt-1 text-xs font-medium"
                    style={{ color: "var(--error)" }}
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold cursor-pointer disabled:opacity-60 ui-transition"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                >
                  {submitting ? "Sending…" : "Send message"}
                </button>

                <p className="text-xs max-w-[38ch]" style={{ color: "var(--ink-muted)" }}>
                  Stored privately in MongoDB for 90 days via TTL index and never published.
                </p>
              </div>

              {submitStatus && (
                <p
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border px-3.5 py-2.5 text-sm"
                  style={{
                    borderColor: submitStatus.type === "error" ? "var(--error)" : "var(--accent)",
                    color: submitStatus.type === "error" ? "var(--error)" : "var(--ink)",
                    backgroundColor: "var(--bg-elevated)",
                  }}
                >
                  {submitStatus.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
