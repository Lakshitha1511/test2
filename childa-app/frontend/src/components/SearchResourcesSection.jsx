import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Search, X } from 'lucide-react';

const items = [
  {
    id: 'sr-edu',
    category: 'Child Rights',
    title: 'Right to Education',
    description: 'Free and compulsory primary education, safe classrooms, and equal learning opportunities.',
    keywords: 'education school learning books unicef',
    to: '/rights/education',
  },
  {
    id: 'sr-health',
    category: 'Child Rights',
    title: 'Right to Health',
    description: 'Timely immunizations, balanced nutrition, clean water, and regular medical checkups.',
    keywords: 'health vaccine nutrition doctor who',
    to: '/rights/health',
  },
  {
    id: 'sr-prot',
    category: 'Child Rights',
    title: 'Right to Protection',
    description: 'Safety from violence, abuse, neglect, bullying, and harmful child labour.',
    keywords: 'protection safety abuse bullying labour',
    to: '/rights/protection',
  },
  {
    id: 'sr-part',
    category: 'Child Rights',
    title: 'Right to Participation',
    description: 'Freedom to express thoughts, share ideas, and be heard in decisions affecting children.',
    keywords: 'participation voice opinion listen',
    to: '/rights/participation',
  },
  {
    id: 'sr-pocso',
    category: 'Laws',
    title: 'POCSO Act, 2012',
    description: 'Protects all children under 18 from sexual offences with child-friendly courts and mandatory reporting.',
    keywords: 'pocso law india abuse safety',
    href: '/#resources',
  },
  {
    id: 'sr-rte',
    category: 'Laws',
    title: 'RTE Act, 2009',
    description: 'Guarantees free and compulsory elementary education for ages 6–14 and bans physical punishment.',
    keywords: 'rte education school law india',
    href: '/#resources',
  },
  {
    id: 'sr-jj',
    category: 'Laws',
    title: 'Juvenile Justice Act, 2015',
    description: 'Establishes Child Welfare Committees (CWC) and Juvenile Justice Boards for care and rehabilitation.',
    keywords: 'juvenile justice cwc jjb adoption',
    href: '/#resources',
  },
  {
    id: 'sr-art12',
    category: 'Articles',
    title: 'UNCRC Article 12 & 13',
    description: 'Respect for the views of the child and freedom of expression.',
    keywords: 'article 12 13 uncrc voice participation',
    to: '/rights/participation',
  },
  {
    id: 'sr-art24',
    category: 'Articles',
    title: 'UNCRC Article 24',
    description: 'Right of the child to the highest attainable standard of health and healthcare.',
    keywords: 'article 24 uncrc health care',
    to: '/rights/health',
  },
  {
    id: 'sr-art28',
    category: 'Articles',
    title: 'UNCRC Articles 28 & 29',
    description: 'Right to free primary education and development of each child’s talents.',
    keywords: 'article 28 29 uncrc education',
    to: '/rights/education',
  },
  {
    id: 'sr-1098',
    category: 'Resources',
    title: 'Childline 1098 Emergency Helpline',
    description: 'Free, confidential 24/7 phone support for any child in need of care or protection in India.',
    keywords: '1098 helpline emergency help phone',
    href: '/#get-help',
  },
  {
    id: 'sr-learn',
    category: 'Resources',
    title: 'Interactive Learning Lessons & Quiz',
    description: 'Short illustrated lessons on safety, health, and laws plus a 20-question Child Rights quiz.',
    keywords: 'learn lessons quiz progress',
    href: '/#learn-more',
  },
  {
    id: 'sr-ncpcr',
    category: 'Resources',
    title: 'NCPCR Official Portal',
    description: 'National Commission for Protection of Child Rights — official government resources and complaints.',
    keywords: 'ncpcr government india portal',
    external: 'https://ncpcr.gov.in/',
  },
];

const categories = ['All', 'Child Rights', 'Laws', 'Articles', 'Resources'];
const suggestions = ['POCSO', 'RTE', '1098', 'Education', 'Health', 'Article 24'];

export default function SearchResourcesSection() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <section id="search" className="hp-section">
      <div className="hp-container">
        <div className="hp-section-head">
          <h2>Search Rights, Laws &amp; Resources</h2>
          <p>Quickly find child rights topics, Indian laws, UNCRC articles, and help resources.</p>
        </div>

        <div className="card sr-box">
          <div className="sr-input-wrap">
            <Search size={18} className="sr-icon" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search e.g. POCSO, RTE, Education, 1098, Article 24..."
              aria-label="Search child rights, laws, articles, and resources"
            />
            {query && (
              <button
                type="button"
                className="sr-clear"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="sr-suggestions">
            <span>Suggestions:</span>
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                className="sr-chip"
                onClick={() => setQuery(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="sr-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {results.length === 0 ? (
            <div className="empty-state">
              No matching results for &ldquo;{query}&rdquo;. Try another keyword or clear the filter.
            </div>
          ) : (
            <div className="sr-results">
              {results.map((item) => (
                <article key={item.id} className="sr-item">
                  <div className="sr-item-top">
                    <span className="badge badge-info">{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.description}</p>
                  {item.to && (
                    <Link to={item.to} className="sr-link">
                      <span>Open Page</span>
                      <ArrowRight size={14} />
                    </Link>
                  )}
                  {item.href && (
                    <a href={item.href} className="sr-link">
                      <span>Jump to Section</span>
                      <ArrowRight size={14} />
                    </a>
                  )}
                  {item.external && (
                    <a
                      href={item.external}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sr-link"
                    >
                      <span>Official Website</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
