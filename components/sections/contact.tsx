"use client";

import * as React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useContent } from "@/components/providers/content-provider";
import { Icon } from "@/lib/icons";
import { Reveal } from "@/components/animations/reveal";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const { siteConfig, socials, sectionCopy } = useContent();
  const [status, setStatus] = React.useState<Status>("idle");
  const endpoint = siteConfig.formspreeEndpoint.trim();

  const contactInfo = [
    { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}` },
    { icon: MapPin, label: "Location", value: siteConfig.location, href: null },
  ].filter(({ value }) => value.trim());

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!endpoint) return;
    const form = e.currentTarget;
    setStatus("sending");

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("sent");
      form.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="editorial-contact section-padding" aria-labelledby="contact-title">
      <div className="editorial-container">
        <header className="editorial-contact-heading">
          <h2 id="contact-title" className="editorial-display-heading">{sectionCopy.contactTitle}</h2>
          {sectionCopy.contactIntro && <p>{sectionCopy.contactIntro}</p>}
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {/* left: info */}
          <Reveal direction="right" className="flex min-w-0 flex-col gap-6">
            <div className="flex flex-col gap-4">
              {contactInfo.map((item) => {
                const inner = (
                  <div className="card-glow glass flex items-center gap-4 rounded-2xl p-5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted">
                        {item.label}
                      </p>
                      <p className="font-medium">{item.value}</p>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} className="block">
                    {inner}
                  </a>
                ) : (
                  <div key={item.label}>{inner}</div>
                );
              })}
            </div>

            {/* availability */}
            <div className="glass flex items-center gap-3 rounded-2xl p-5">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
              </span>
              <p className="text-sm font-medium">
                {siteConfig.available
                  ? "Currently available for new projects"
                  : "Currently booked"}
              </p>
            </div>

            {/* socials */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-all hover:-translate-y-1 hover:border-primary hover:text-primary"
                >
                  <Icon name={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>

          </Reveal>

          {/* right: form */}
          {endpoint && <Reveal className="card-glow glass min-w-0 rounded-3xl p-6 md:p-8">
            <form onSubmit={onSubmit} className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" placeholder="Jane Doe" />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="jane@email.com"
                />
              </div>
              <Field label="Subject" name="_subject" placeholder="Project inquiry" />
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="min-w-0 resize-none rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="editorial-action editorial-send"
              >
                {status === "sending" && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                {status === "sent" && <CheckCircle2 className="h-4 w-4" />}
                {status === "error" && <AlertCircle className="h-4 w-4" />}
                {status === "idle" && <Send className="h-4 w-4" />}
                {status === "idle" && "Send Message"}
                {status === "sending" && "Sending..."}
                {status === "sent" && "Message Sent!"}
                {status === "error" && "Try Again"}
              </button>

              {status === "error" && (
                <p className="flex items-center gap-2 text-sm text-accent">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </form>
          </Reveal>}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="min-w-0 rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-primary focus:ring-1 focus:ring-primary"
      />
    </div>
  );
}
