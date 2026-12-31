import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import { childRightsData, rightsList } from '../data/childRightsData';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function ChildRightsDetailPage() {
  const { category } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const data = childRightsData[category];

  useEffect(() => {
    if (!user || !data) return;
    api
      .get('/bookmarks')
      .then((res) => setSaved(res.data.some((b) => b.itemId === `rights-${data.id}`)))
      .catch(() => {});
  }, [user, data?.id]);

  if (!data) {
    return <Navigate to="/rights/education" replace />;
  }

  const toggleBookmark = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    const itemId = `rights-${data.id}`;
    if (saved) {
      await api.delete(`/bookmarks/${itemId}`);
      setSaved(false);
    } else {
      await api.post('/bookmarks', {
        itemId,
        title: data.title,
        category: 'Child Rights',
        description: data.definition,
        url: `/rights/${data.id}`,
      });
      setSaved(true);
    }
  };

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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <span className="badge" style={{ background: data.bg, color: data.accent }}>
              {data.article}
            </span>
            <button type="button" className={`btn btn-sm ${saved ? 'btn-primary' : 'btn-ghost'}`} onClick={toggleBookmark}>
              <Bookmark size={14} />
              <span>{saved ? 'Saved' : 'Save Bookmark'}</span>
            </button>
          </div>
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
