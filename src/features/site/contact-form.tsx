"use client";

import { useState } from "react";

const PHONE = "2348076465550";
const EMAIL = "info@amacotechaibes.com";

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Subject: ${form.subject}`,
      `Message: ${form.message}`,
    ].join("\n");
    const waUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
    const mailUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject || "Inquiry from Amacotech website")}&body=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    window.location.href = mailUrl;
    setSent(true);
  }

  const inputClass =
     "w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand";

  return (
     <div className="rounded-2xl glass-panel p-6 shadow-xl sm:p-8">
      <h2 className="text-2xl font-black text-brand">Send Us an Inquiry</h2>
      <p className="mt-2 text-sm leading-7 text-muted">
        Fill out the form below and we will get back to you promptly. Your inquiry is also sent to
        our WhatsApp for the fastest response.
      </p>

      {sent ? (
        <div className="mt-6 rounded-xl bg-brand-soft p-5 text-sm leading-7 text-brand-strong">
          <strong className="block">Thank you, {form.name || "friend"}!</strong>
          Your inquiry has been prepared in your email app and WhatsApp. If nothing opened, please
          reach us directly at{" "}
          <a href={`tel:+${PHONE}`} className="font-bold underline">
            (+234) 8076465550
          </a>{" "}
          or{" "}
          <a href={`mailto:${EMAIL}`} className="font-bold underline">
            {EMAIL}
          </a>
          .
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-bold text-foreground">
                Full Name <span className="text-brand">*</span>
              </label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-foreground">
                Email Address <span className="text-brand">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-xs font-bold text-foreground">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+234 ..."
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="subject" className="mb-1.5 block text-xs font-bold text-foreground">
                Subject <span className="text-brand">*</span>
              </label>
              <select
                id="subject"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select a subject</option>
                <option>Food Production &amp; Processing</option>
                <option>ICT &amp; Multimedia</option>
                <option>Career Education</option>
                <option>Trainings</option>
                <option>Publications</option>
                <option>Stage Lighting &amp; Events</option>
                <option>Distributorship / Subscription</option>
                <option>Bulk Orders</option>
                <option>Other Inquiry</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-xs font-bold text-foreground">
              Message <span className="text-brand">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="How can we help you?"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="mt-2 btn btn-primary"
          >
            Send Inquiry
          </button>
        </form>
      )}
    </div>
  );
}
