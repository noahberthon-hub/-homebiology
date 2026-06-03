import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import SectionHeader from "@/components/ui/SectionHeader";
export const metadata: Metadata = { title: "Contact", description: "Contact HomeBiology or list your studio." };
export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-10">
              <SectionHeader eyebrow="Get in touch" title="Tell us about your project" subtitle="A question, a commission, or you'd like to list your studio? We reply within 48 hours." />
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-sand-100 flex items-center justify-center flex-shrink-0"><svg className="w-5 h-5 text-forest-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg></div>
                  <div><p className="font-sans text-sm font-medium text-charcoal">Email</p><p className="font-sans text-sm text-sand-500">hello@homebiology.com</p></div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-sand-100 flex items-center justify-center flex-shrink-0"><svg className="w-5 h-5 text-forest-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg></div>
                  <div><p className="font-sans text-sm font-medium text-charcoal">Based in</p><p className="font-sans text-sm text-sand-500">Paris & operating worldwide</p></div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-sand-100 flex items-center justify-center flex-shrink-0"><svg className="w-5 h-5 text-forest-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
                  <div><p className="font-sans text-sm font-medium text-charcoal">Response time</p><p className="font-sans text-sm text-sand-500">Within 48 business hours</p></div>
                </div>
              </div>
              <div className="bg-forest-50 border border-forest-100 p-5 space-y-2">
                <p className="font-sans text-xs font-medium tracking-widest uppercase text-forest-700">Are you a maker?</p>
                <p className="font-sans text-sm text-forest-600 leading-relaxed">Use the form opposite and select "List my studio". Our curation team will review your application and get back to you within 5 business days.</p>
              </div>
            </div>
            <div className="bg-sand-50 border border-sand-200 p-8"><ContactForm /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
