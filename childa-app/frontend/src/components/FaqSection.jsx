import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

const faqs = [
  {
    id: 'faq-1',
    category: 'Child Rights',
    q: 'Who is protected under child rights laws?',
    a: 'Every person under 18 years of age is protected under the UN Convention on the Rights of the Child (UNCRC) and Indian child protection laws, regardless of gender, background, or ability.',
  },
  {
    id: 'faq-2',
    category: 'Education',
    q: 'Is school education free in India?',
    a: 'Yes. Under the Right to Education (RTE) Act, 2009, every child aged 6 to 14 years has the right to free and compulsory elementary education in a neighborhood government school.',
  },
  {
    id: 'faq-3',
    category: 'Education',
    q: 'Are teachers allowed to use physical punishment in school?',
    a: 'No. The RTE Act, 2009 strictly bans physical punishment and mental harassment in schools.',
  },
  {
    id: 'faq-4',
    category: 'Protection',
    q: 'What should a child do if they feel unsafe or are being bullied?',
    a: 'Move to a safe place, say NO if something feels wrong, and tell a trusted adult such as a parent, teacher, or school counselor. You can also call Childline 1098 anytime for free, confidential help.',
  },
  {
    id: 'faq-5',
    category: 'Protection',
    q: 'What is Childline 1098 and when should someone call it?',
    a: 'Childline 1098 is India’s free 24/7 emergency helpline for children in need of care or protection — including cases of abuse, child labour, missing children, or unsafe situations.',
  },
  {
    id: 'faq-6',
    category: 'Protection',
    q: 'Does the POCSO Act protect both boys and girls?',
    a: 'Yes. The Protection of Children from Sexual Offences (POCSO) Act, 2012 is gender-neutral and protects every child under 18 years of age.',
  },
];

export default function FaqSection() {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(faqs[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter(
      (f) =>
        f.q.toLowerCase().includes(q) ||
        f.a.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="faq" className="hp-section hp-section-alt">
      <div className="hp-container">
        <div className="hp-section-head">
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers about child rights, education, and staying safe.</p>
        </div>

        <div className="faq-wrap">
          <div className="sr-input-wrap" style={{ marginBottom: '1rem' }}>
            <Search size={18} className="sr-icon" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search FAQs (e.g. RTE, 1098, POCSO, bullying)..."
              aria-label="Search FAQs"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="card empty-state">No matching questions found.</div>
          ) : (
            <div className="faq-list">
              {filtered.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="card faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      <div>
                        <span className="badge badge-info" style={{ marginBottom: '0.35rem' }}>
                          {item.category}
                        </span>
                        <div className="faq-q">{item.q}</div>
                      </div>
                      <ChevronDown
                        size={20}
                        className={`faq-chevron ${isOpen ? 'open' : ''}`}
                      />
                    </button>
                    {isOpen && <p className="faq-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
