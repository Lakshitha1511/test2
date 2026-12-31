import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import { childRightsData, rightsList } from '../data/childRightsData';

export default function ChildRightsDetailPage() {
  const { category } = useParams();
  const data = childRightsData[category];

  if (!data) {
    return <Navigate to="/rights/education" replace />;
  }

  return (
    <div className="hp">
      <Navbar />

      <main className="hp-container" style={{ padding: '2.5rem 1.5rem 4rem' }}>
        <Link to="/#explore-rights" className="btn btn-ghost btn-sm" style={{ marginBottom: '1.25rem' }}>
          <ArrowLeft size={15} />
          <span>Back to Home</span>
        </Link>

        <div className="rd-tabs">
          {rightsList.map((item) => (
            <Link
              key={item.id}
              to={`/rights/${item.id}`}
              className={`btn btn-sm ${item.id === data.id ? 'btn-primary' : 'btn-ghost'}`}
            >
              {item.title.replace('Right to ', '')}
            </Link>
          ))}
        </div>

        <section className="card rd-hero" style={{ borderTop: `4px solid ${data.accent}`, marginBottom: '1.5rem' }}>
          <span className="badge" style={{ background: data.bg, color: data.accent, marginBottom: '0.75rem' }}>
            {data.article}
          </span>
          <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.4rem)', marginBottom: '0.6rem' }}>
            {data.title}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text)', maxWidth: 760 }}>
            {data.definition}
          </p>
        </section>

        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <section className="card">
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem', color: data.accent }}>
              Why It Is Important
            </h2>
            <ul className="rd-list">
              {data.importance.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={17} style={{ color: data.accent, flexShrink: 0, marginTop: 3 }} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="card">
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.85rem', color: data.accent }}>
              Real-Life Examples
            </h2>
            <ul className="rd-list">
              {data.examples.map((ex) => (
                <li key={ex}>
                  <ShieldCheck size={17} style={{ color: data.accent, flexShrink: 0, marginTop: 3 }} />
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="card">
          <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Official Sources</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {data.sources.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <span>{src.label}</span>
                <ExternalLink size={14} />
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
