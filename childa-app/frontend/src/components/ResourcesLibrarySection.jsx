import React, { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, FileText, Search, Video } from 'lucide-react';

const libraryItems = [
  {
    id: 'lib-1',
    type: 'Articles',
    title: 'What Is the Convention on the Rights of the Child?',
    source: 'UNICEF',
    description: 'Child-friendly overview of the UNCRC and why every right matters.',
    url: 'https://www.unicef.org/child-rights-convention/what-is-the-convention',
  },
  {
    id: 'lib-2',
    type: 'Articles',
    title: 'Child Health & Immunization Essentials',
    source: 'WHO',
    description: 'Evidence-based guidance on child nutrition, vaccines, and healthy development.',
    url: 'https://www.who.int/health-topics/child-health',
  },
  {
    id: 'lib-3',
    type: 'Videos',
    title: 'Know Your Rights — Child Rights Awareness Videos',
    source: 'UNICEF YouTube',
    description: 'Short animated and educational videos explaining children’s rights and safety.',
    url: 'https://www.youtube.com/@unicef',
  },
  {
    id: 'lib-4',
    type: 'Videos',
    title: 'Childline 1098 Awareness & Safety Stories',
    source: 'Childline India',
    description: 'Video stories showing how children and adults can seek help through 1098.',
    url: 'https://www.childlineindia.org/',
  },
  {
    id: 'lib-5',
    type: 'Official Documents',
    title: 'UN Convention on the Rights of the Child (Full Text)',
    source: 'OHCHR',
    description: 'The official United Nations treaty text covering all 54 articles.',
    url: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child',
  },
  {
    id: 'lib-6',
    type: 'Official Documents',
    title: 'POCSO Act, 2012 & Juvenile Justice Act, 2015',
    source: 'India Code',
    description: 'Official Government of India legal texts for child protection.',
    url: 'https://www.indiacode.nic.in/handle/123456789/2079',
  },
];

const typeFilters = ['All', 'Articles', 'Videos', 'Official Documents'];

const typeIcon = {
  Articles: BookOpen,
  Videos: Video,
  'Official Documents': FileText,
};

export default function ResourcesLibrarySection() {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return libraryItems.filter((item) => {
      const matchType = filter === 'All' || item.type === filter;
      if (!matchType) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <section id="library" className="hp-section">
      <div className="hp-container">
        <div className="hp-section-head">
          <h2>Resources Library</h2>
          <p>Educational articles, videos, and official documents from verified organizations.</p>
        </div>

        <div className="card" style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="sr-filters">
              {typeFilters.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`btn btn-sm ${filter === t ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setFilter(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="sr-input-wrap" style={{ minWidth: 240, flex: '0 1 320px' }}>
              <Search size={16} className="sr-icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter library..."
                aria-label="Filter resources library"
              />
            </div>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="card empty-state">No resources match your filter.</div>
        ) : (
          <div className="sr-results">
            {visible.map((item) => {
              const Icon = typeIcon[item.type] || BookOpen;
              return (
                <article key={item.id} className="card sr-item" style={{ background: '#fff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="badge badge-info" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Icon size={12} />
                      <span>{item.type}</span>
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>{item.source}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="sr-link">
                    <span>Open Verified Resource</span>
                    <ExternalLink size={14} />
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
