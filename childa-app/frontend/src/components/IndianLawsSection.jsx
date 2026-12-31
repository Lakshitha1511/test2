import React from 'react';
import { BookOpen, ExternalLink, Scale, ShieldCheck } from 'lucide-react';

const laws = [
  {
    id: 'pocso',
    shortName: 'POCSO Act, 2012',
    fullName: 'Protection of Children from Sexual Offences Act',
    icon: ShieldCheck,
    accent: '#4f46e5',
    bg: '#e0e7ff',
    summary:
      'A strong Indian law that protects all children under 18 from sexual abuse, harassment, and exploitation — regardless of gender.',
    provisions: [
      'Defines clear, strict punishments for any form of sexual offence against a child.',
      'Makes reporting suspected abuse mandatory so children receive timely help.',
      'Provides child-friendly police and court procedures to protect the child’s identity and comfort.',
      'Sets up Special Courts for faster, sensitive handling of cases.',
    ],
    referenceLabel: 'Official Act — India Code (POCSO 2012)',
    referenceUrl: 'https://www.indiacode.nic.in/handle/123456789/2079',
  },
  {
    id: 'rte',
    shortName: 'RTE Act, 2009',
    fullName: 'Right of Children to Free and Compulsory Education Act',
    icon: BookOpen,
    accent: '#0284c7',
    bg: '#e0f2fe',
    summary:
      'Guarantees free and compulsory elementary education for every child in India aged 6 to 14 years under Article 21A of the Constitution.',
    provisions: [
      'No child aged 6–14 can be charged fees or denied admission in a neighborhood government school.',
      'Bans physical punishment and mental harassment in schools.',
      'Reserves 25% of seats in private unaided schools for children from disadvantaged groups.',
      'Sets minimum standards for classrooms, trained teachers, drinking water, and toilets.',
    ],
    referenceLabel: 'Ministry of Education — RTE Act',
    referenceUrl: 'https://dsel.education.gov.in/rte',
  },
  {
    id: 'jj',
    shortName: 'Juvenile Justice Act, 2015',
    fullName: 'Juvenile Justice (Care and Protection of Children) Act',
    icon: Scale,
    accent: '#0d9488',
    bg: '#ccfbf1',
    summary:
      'Focuses on the care, protection, rehabilitation, and fair treatment of children in need of support and children in conflict with the law.',
    provisions: [
      'Establishes Child Welfare Committees (CWC) to help orphaned, abandoned, or vulnerable children.',
      'Sets up Juvenile Justice Boards (JJB) to ensure fair, reform-focused handling rather than harsh punishment.',
      'Regulates safe adoption procedures and foster care so children can grow up in loving families.',
      'Prioritizes rehabilitation, education, and skill development to help children rebuild their future.',
    ],
    referenceLabel: 'Official Act — India Code (JJ Act 2015)',
    referenceUrl: 'https://www.indiacode.nic.in/handle/123456789/2148',
  },
];

export default function IndianLawsSection() {
  return (
    <section id="resources" className="hp-section hp-section-alt">
      <div className="hp-container">
        <div className="hp-section-head">
          <h2>Indian Child Rights Laws</h2>
          <p>
            Key laws passed by the Government of India to protect every child’s safety, education, and dignity.
          </p>
        </div>

        <div className="laws-grid">
          {laws.map((law) => {
            const Icon = law.icon;
            return (
              <article key={law.id} className="card law-card" style={{ borderTop: `4px solid ${law.accent}` }}>
                <div className="law-head">
                  <div className="hp-card-icon" style={{ background: law.bg, color: law.accent, marginBottom: 0 }}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 style={{ color: law.accent }}>{law.shortName}</h3>
                    <span className="law-full">{law.fullName}</span>
                  </div>
                </div>

                <p className="law-summary">{law.summary}</p>

                <ul className="law-list">
                  {law.provisions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <a
                  href={law.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm law-ref"
                >
                  <span>{law.referenceLabel}</span>
                  <ExternalLink size={14} />
                </a>
              </article>
            );
          })}
        </div>

        <p className="laws-note">
          Additional official portal:{' '}
          <a href="https://ncpcr.gov.in/" target="_blank" rel="noopener noreferrer">
            National Commission for Protection of Child Rights (NCPCR)
          </a>{' '}
          &amp;{' '}
          <a href="https://wcd.nic.in/" target="_blank" rel="noopener noreferrer">
            Ministry of Women &amp; Child Development (MWCD)
          </a>
          .
        </p>
      </div>
    </section>
  );
}
