import { Certification } from "@/types";

interface CertificationBadgesProps {
  certifications: Certification[];
}

export default function CertificationBadges({ certifications }: CertificationBadgesProps) {
  if (!certifications.length) return null;

  return (
    <div className="space-y-3">
      <p className="font-sans text-xs tracking-widest uppercase text-sand-500">Certifications</p>
      <div className="flex flex-wrap gap-3">
        {certifications.map((cert) => (
          <div key={cert.name} className="flex items-center gap-2 bg-forest-50 border border-forest-100 px-3 py-2">
            <svg className="w-4 h-4 text-forest-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
            </svg>
            <div>
              <p className="font-sans text-xs font-medium text-forest-700">{cert.name}</p>
              <p className="font-sans text-xs text-forest-500">{cert.issuer} · {cert.year}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
