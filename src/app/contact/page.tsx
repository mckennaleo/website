"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  const c = t.contact;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", subject: "", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
        setTimeout(() => setSubmitted(false), 6000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Same type system as the other pages: italic serif labels, body-size text, 15px minimum, no capitals.
  const inputClass =
    "w-full bg-transparent border-0 border-b border-accent/30 px-0 py-2 text-[clamp(1.05rem,1.3vw,1.25rem)] text-accent placeholder:text-accent/40 focus:outline-none focus:border-accent transition-colors";
  const labelClass = "block text-[15px] opacity-60";
  const bodyText = "text-[clamp(1.15rem,1.6vw,1.5rem)] leading-[1.3] tracking-[-0.01em]";

  return (
    <div className="px-gutter pt-8 md:pt-16 pb-24">
      <h1 className="label text-3xl mb-12">{c.title}</h1>

      <div className="grid md:grid-cols-5 gap-[4vw]">
        {/* Contact details */}
        <div className="md:col-span-2">
          <h2 className="label text-2xl mb-8">{c.infoTitle}</h2>

          <dl className="space-y-6">
            <div>
              <dt className={labelClass}>{c.email}</dt>
              <dd className={bodyText}>
                <a href="mailto:mckenna.leo@gmail.com" className="hover:opacity-60 transition-opacity">
                  mckenna.leo@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className={labelClass}>{c.phone}</dt>
              <dd className={bodyText}>
                <a href="tel:+33688715867" className="hover:opacity-60 transition-opacity">
                  +33 6 88 71 58 67
                </a>
              </dd>
            </div>
            <div>
              <dt className={labelClass}>{c.address}</dt>
              <dd className={bodyText}>Paris, France</dd>
            </div>
          </dl>

          <p className="text-[15px] leading-relaxed mt-10 max-w-[28rem]">{c.bookingNote}</p>
        </div>

        {/* Form */}
        <div className="md:col-span-3 max-w-[46rem]">
          <h2 className="label text-2xl mb-8">{c.formTitle}</h2>

          {submitted && (
            <p className="mb-8 px-5 py-4 bg-band text-[15px]">{c.success}</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className={labelClass}>{c.nameLabel}</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>{c.emailLabel}</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>{c.phoneLabel}</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>{c.subjectLabel}</label>
              <select name="subject" value={formData.subject} onChange={handleChange} required className={inputClass}>
                <option value="">{c.selectSubject}</option>
                <option value="booking">{c.subjects.booking}</option>
                <option value="media">{c.subjects.media}</option>
                <option value="collaboration">{c.subjects.collaboration}</option>
                <option value="other">{c.subjects.other}</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>{c.messageLabel}</label>
              <textarea name="message" value={formData.message} onChange={handleChange} required rows={5} className={`${inputClass} resize-none`} />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-3 bg-accent text-paper text-[15px] hover:opacity-85 transition-opacity disabled:opacity-50"
            >
              {isSubmitting ? c.sending : c.send}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
