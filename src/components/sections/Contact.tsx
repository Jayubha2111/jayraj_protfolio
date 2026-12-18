"use client";
import { useState } from "react";
import { Check, Github, Instagram, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { personalInfo, socialLinks } from "@/data/index";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";

const socialIcons: Record<string, React.ReactNode> = {
  linkedin: <Linkedin size={18} />,
  github: <Github size={18} />,
  instagram: <Instagram size={18} />,
};

const field =
  "w-full border-b border-ivory/20 bg-transparent py-3 text-base text-ivory outline-none transition-colors placeholder:text-ivory/30 focus:border-gold";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Failed to send message");
      setSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Unable to send message.");
    } finally {
      setSending(false);
    }
  };

  const items = [
    { icon: <Mail size={18} />, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <Phone size={18} />, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: <MapPin size={18} />, label: "Location", value: personalInfo.location, href: undefined },
  ];

  return (
    <Panel id="contact" theme="dark" z={9}>
      <Reveal>
        <p className="eyebrow">Contact</p>
        <h2 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Let&apos;s work
          together<span className="text-gold">.</span>
        </h2>
        <p className="mt-6 text-ivory/60">{personalInfo.availableFor}</p>
      </Reveal>

      <div className="mt-10 lg:mt-[5vh] grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <div className="space-y-8">
            {items.map((it) => (
              <div key={it.label} className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                  {it.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-ivory/40">{it.label}</p>
                  {it.href ? (
                    <a href={it.href} className="break-all transition-colors hover:text-gold">
                      {it.value}
                    </a>
                  ) : (
                    <p>{it.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.platform}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/15 transition-all hover:border-gold hover:bg-gold hover:text-ink"
                >
                  {socialIcons[s.icon]}
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid gap-x-8 sm:grid-cols-2">
              <input name="name" value={formData.name} onChange={handleChange} required placeholder="Your name *" className={field} />
              <input name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="Your email *" className={field} />
            </div>
            <input name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" className={field} />
            <textarea name="message" value={formData.message} onChange={handleChange} required rows={4} placeholder="Tell me about your project *" className={`${field} resize-none`} />
            <button type="submit" disabled={sending || sent} className="btn-gold mt-6 disabled:opacity-70">
              {sent ? (
                <>
                  <Check size={18} /> Message sent
                </>
              ) : (
                <>
                  {sending ? "Sending…" : "Send message"} <Send size={16} />
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </Panel>
  );
}
