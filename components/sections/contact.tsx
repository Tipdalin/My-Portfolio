"use client";

import { useState } from "react";
import { Info, MailCheck, Send } from "lucide-react";
import { personal } from "@/data/personal";
import { ui } from "@/data/ui";
import { useLocale } from "@/components/providers/locale-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { SocialIcon } from "@/components/ui/social-icon";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const { t } = useLocale();
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [mailtoOpened, setMailtoOpened] = useState(false);

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = t(ui.contact.errors.nameRequired);
    if (!values.email.trim()) next.email = t(ui.contact.errors.emailRequired);
    else if (!EMAIL_RE.test(values.email.trim())) next.email = t(ui.contact.errors.emailInvalid);
    if (values.message.trim().length < 10) next.message = t(ui.contact.errors.messageRequired);
    return next;
  }

  function handleChange(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      // Clear the field's error as soon as the user edits it again.
      setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
    };
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    /**
     * No email service / backend is configured yet, so the form composes a
     * mailto: draft instead — this is communicated to the visitor and we never
     * claim a message was "sent". To wire up real delivery, POST `form` to a
     * route handler or a service like Resend/Formspree here.
     */
    const subject = encodeURIComponent(`Portfolio contact from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`,
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setMailtoOpened(true);
  }

  const inputClasses = (hasError: boolean) =>
    cn(
      "w-full border bg-background-2 px-4 py-3 text-sm text-foreground placeholder:text-muted",
      "transition-colors duration-200 focus:border-accent focus:outline-none",
      hasError ? "border-accent" : "border-line-strong",
    );

  return (
    <section id="contact" className="scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow={t(ui.contact.eyebrow)} title={t(ui.contact.title)} />

        <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
          {/* Intro + direct channels */}
          <div className="flex flex-col gap-5">
            <Reveal>
              <p className="leading-relaxed text-muted">{t(ui.contact.intro)}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex flex-col gap-3">
                {personal.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="glass flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
                  >
                    <SocialIcon name={s.icon} className="h-4 w-4 text-accent" />
                    <span className="font-medium">{s.label}</span>
                    <span className="ml-auto truncate text-xs text-muted">
                      {s.href.replace(/^(https:\/\/|mailto:)/, "")}
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.15}>
            <GlassCard interactive={false} className="p-6 sm:p-8">
              <div className="mb-6 flex items-start gap-2.5 rounded-lg border border-line-strong border-l-4 border-l-accent p-3.5 text-xs leading-relaxed text-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <p>{t(ui.contact.notConfigured)}</p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
                      {t(ui.contact.name)}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange("name")}
                      placeholder={t(ui.contact.namePlaceholder)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className={inputClasses(Boolean(errors.name))}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
                      {t(ui.contact.email)}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange("email")}
                      placeholder={t(ui.contact.emailPlaceholder)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className={inputClasses(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
                    {t(ui.contact.message)}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange("message")}
                    placeholder={t(ui.contact.messagePlaceholder)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={cn(inputClasses(Boolean(errors.message)), "resize-y")}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button type="submit" className="self-start">
                  <Send className="h-4 w-4" aria-hidden />
                  {t(ui.contact.send)}
                </Button>

                <div aria-live="polite">
                  {mailtoOpened && (
                    <p className="flex items-start gap-2 rounded-lg border border-line-strong border-l-4 border-l-accent p-3.5 text-sm text-foreground">
                      <MailCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      <span>
                        {t(ui.contact.mailtoOpened)}{" "}
                        <a
                          href={`mailto:${personal.email}`}
                          className="link-underline font-medium text-accent"
                        >
                          {personal.email}
                        </a>
                      </span>
                    </p>
                  )}
                </div>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
