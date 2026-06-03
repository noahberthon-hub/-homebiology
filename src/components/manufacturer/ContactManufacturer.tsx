"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

interface ContactManufacturerProps {
  manufacturerName: string;
  manufacturerId: string;
}

export default function ContactManufacturer({ manufacturerName, manufacturerId }: ContactManufacturerProps) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", project: "", budget: "", timeline: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Phase 1: mock submit
    console.log("Contact request:", { manufacturerId, ...form });
    setSent(true);
  };

  if (sent) {
    return (
      <div className="bg-forest-50 border border-forest-200 p-6 text-center space-y-3">
        <svg className="w-10 h-10 text-forest-500 mx-auto" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="font-serif text-xl text-forest-700">Message envoyé !</p>
        <p className="font-sans text-sm text-forest-600">
          {manufacturerName} vous répondra dans les 48 heures.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="font-sans text-xs tracking-widest uppercase text-sand-500 mb-4">
        Contacter {manufacturerName}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-sans text-xs text-sand-500 mb-1.5">Votre nom *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 bg-cream border border-sand-200 font-sans text-sm text-charcoal focus:outline-none focus:border-sand-400"
            placeholder="Jean Dupont"
          />
        </div>
        <div>
          <label className="block font-sans text-xs text-sand-500 mb-1.5">Email *</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 bg-cream border border-sand-200 font-sans text-sm text-charcoal focus:outline-none focus:border-sand-400"
            placeholder="jean@exemple.fr"
          />
        </div>
      </div>

      <div>
        <label className="block font-sans text-xs text-sand-500 mb-1.5">Décrivez votre projet *</label>
        <textarea
          required
          rows={4}
          value={form.project}
          onChange={(e) => setForm({ ...form, project: e.target.value })}
          className="w-full px-4 py-3 bg-cream border border-sand-200 font-sans text-sm text-charcoal focus:outline-none focus:border-sand-400 resize-none"
          placeholder="Type de meuble, dimensions, matériaux souhaités, usage prévu…"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-sans text-xs text-sand-500 mb-1.5">Budget indicatif</label>
          <select
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full px-4 py-3 bg-cream border border-sand-200 font-sans text-sm text-charcoal focus:outline-none focus:border-sand-400 cursor-pointer"
          >
            <option value="">Sélectionner</option>
            <option value="<500">Moins de 500€</option>
            <option value="500-2000">500€ – 2 000€</option>
            <option value="2000-10000">2 000€ – 10 000€</option>
            <option value=">10000">Plus de 10 000€</option>
          </select>
        </div>
        <div>
          <label className="block font-sans text-xs text-sand-500 mb-1.5">Délai souhaité</label>
          <select
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            className="w-full px-4 py-3 bg-cream border border-sand-200 font-sans text-sm text-charcoal focus:outline-none focus:border-sand-400 cursor-pointer"
          >
            <option value="">Sélectionner</option>
            <option value="<4weeks">Moins de 4 semaines</option>
            <option value="1-3months">1 à 3 mois</option>
            <option value="3-6months">3 à 6 mois</option>
            <option value=">6months">Plus de 6 mois</option>
          </select>
        </div>
      </div>

      <p className="font-sans text-xs text-sand-400 italic">
        Votre demande est transmise directement au fabricant. HomeBiology ne facture aucun frais sur cette mise en relation.
      </p>

      <Button type="submit" size="md" className="w-full sm:w-auto">
        Envoyer la demande
      </Button>
    </form>
  );
}
