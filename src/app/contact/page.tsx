"use client";

import Link from "next/link";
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

  const inputClass = "w-full px-4 py-3 border border-gray-300 bg-white text-sm focus:outline-none focus:border-navy transition";

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <Link href="/" className="text-gray-500 hover:text-navy text-xs tracking-widest uppercase transition mb-10 inline-block">
        ← {t.nav.home}
      </Link>

      <h1 className="font-serif text-4xl font-bold text-navy mb-10">{c.title}</h1>

      <div className="grid md:grid-cols-2 gap-16">
        {/* Contact info */}
        <div>
          <h2 className="text-xs tracking-widest uppercase text-gray-400 mb-6">{c.infoTitle}</h2>

          <div className="space-y-6 text-sm">
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">{c.email}</p>
              <a href="mailto:mckenna.leo@gmail.com" className="text-navy hover:text-gold transition">
                mckenna.leo@gmail.com
              </a>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">{c.phone}</p>
              <a href="tel:+33688715867" className="text-navy hover:text-gold transition">
                +33 06 88 71 58 67
              </a>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">{c.address}</p>
              <p className="text-gray-700">Paris, France</p>
            </div>
          </div>

          <p className="text-gray-500 text-sm mt-8 leading-relaxed">{c.bookingNote}</p>
        </div>

        {/* Form */}
        <div>
          <h2 className="text-xs tracking-widest uppercase text-gray-400 mb-6">{c.formTitle}</h2>

          {submitted && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 text-sm">
              {c.success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 mb-2">{c.nameLabel}</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 mb-2">{c.emailLabel}</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 mb-2">{c.phoneLabel}</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 mb-2">{c.subjectLabel}</label>
              <select name="subject" value={formData.subject} onChange={handleChange} required className={inputClass}>
                <option value="">{c.selectSubject}</option>
                <option value="booking">{c.subjects.booking}</option>
                <option value="media">{c.subjects.media}</option>
                <option value="collaboration">{c.subjects.collaboration}</option>
                <option value="other">{c.subjects.other}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 mb-2">{c.messageLabel}</label>
              <textarea name="message" value={formData.message} onChange={handleChange} required rows={5} className={`${inputClass} resize-none`} />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-navy text-white text-xs tracking-widest uppercase hover:bg-navy-light transition disabled:opacity-50"
            >
              {isSubmitting ? c.sending : c.send}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
