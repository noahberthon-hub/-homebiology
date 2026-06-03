"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };
  if (sent) {
    return (
      <div className="text-center space-y-4 py-8">
        <svg className="w-12 h-12 text-forest-500 mx-auto" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <p className="font-serif text-2xl text-charcoal">Message received!</p>
        <p className="font-sans text-sm text-sand-500">We'll get back to you within 48 hours.</p>
        <button onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }} className="font-sans text-xs tracking-widest uppercase text-sand-500 hover:text-charcoal transition-colors mt-4 block mx-auto">Send another message</button>
      </div>
    );
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><label className="block font-sans text-xs text-sand-500 mb-1.5">Your name *</label><input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 bg-cream border border-sand-200 font-sans text-sm text-charcoal focus:outline-none focus:border-sand-400" placeholder="Jane Smith" /></div>
        <div><label className="block font-sans text-xs text-sand-500 mb-1.5">Email *</label><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 bg-cream border border-sand-200 font-sans text-sm text-charcoal focus:outline-none focus:border-sand-400" placeholder="jane@example.com" /></div>
      </div>
      <div><label className="block font-sans text-xs text-sand-500 mb-1.5">Subject *</label>
        <select required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 bg-cream border border-sand-200 font-sans text-sm text-charcoal focus:outline-none focus:border-sand-400 cursor-pointer">
          <option value="">Select a subject</option>
          <option value="project">Project enquiry or advice</option>
          <option value="list">List my studio</option>
          <option value="press">Press & partnerships</option>
          <option value="other">Other question</option>
        </select>
      </div>
      <div><label className="block font-sans text-xs text-sand-500 mb-1.5">Message *</label><textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 bg-cream border border-sand-200 font-sans text-sm text-charcoal focus:outline-none focus:border-sand-400 resize-none" placeholder="Describe your enquiry…" /></div>
      <Button type="submit" size="md">Send message</Button>
    </form>
  );
}
