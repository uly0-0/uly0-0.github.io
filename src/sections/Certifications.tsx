'use client';

import Section from '@/components/Section';
import portfolioData from '@/data/portfolio.json';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {portfolioData.certifications.map((cert, index) => (
          <a
            key={cert.id}
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group opacity-0 animate-fade-in h-full block"
            style={{
              animationDelay: `${0.2 + index * 0.15}s`,
              animationFillMode: 'forwards',
            }}
          >
            <div className="flex items-center gap-4 h-full bg-navy-800 rounded-xl p-5 border border-navy-700 shadow-sm group-hover:border-skyblue-500/60 group-hover:-translate-y-0.5 group-hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 flex-shrink-0 overflow-hidden flex items-center justify-center">
                <img
                  src={`${BASE}${cert.image}`}
                  alt={cert.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-slate-200 font-semibold group-hover:text-skyblue-500 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-slate-400 text-sm mt-1">{cert.issuer}</p>
                <p className="text-slate-500 text-xs font-mono mt-1">{cert.date}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
