import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ExternalLink, Trash2 } from 'lucide-react';
import api from '../api';

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () =>
    api
      .get('/bookmarks')
      .then((res) => setBookmarks(res.data))
      .catch(() => setError('Could not load your bookmarks.'))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const removeBookmark = async (itemId) => {
    await api.delete(`/bookmarks/${encodeURIComponent(itemId)}`);
    setBookmarks((prev) => prev.filter((b) => b.itemId !== itemId));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Bookmarks</h1>
          <p>Saved child rights articles, laws, and educational resources.</p>
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading bookmarks...</div>
      ) : bookmarks.length === 0 ? (
        <div className="card empty-state">
          <Bookmark size={28} style={{ marginBottom: '0.5rem', color: 'var(--primary)' }} />
          <p>No saved bookmarks yet. Save any article or resource from the home or rights pages.</p>
          <Link to="/" className="btn btn-primary btn-sm" style={{ marginTop: '0.85rem' }}>
            Explore Articles
          </Link>
        </div>
      ) : (
        <div className="grid-2">
          {bookmarks.map((b) => (
            <article key={b._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span className="badge badge-info">{b.category}</span>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeBookmark(b.itemId)}
                  title="Remove bookmark"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <h3 style={{ fontSize: '1.08rem' }}>{b.title}</h3>
              {b.description && <p style={{ fontSize: '0.9rem', color: 'var(--muted)', flex: 1 }}>{b.description}</p>}
              {b.url?.startsWith('http') ? (
                <a href={b.url} target="_blank" rel="noopener noreferrer" className="sr-link">
                  <span>Open Resource</span>
                  <ExternalLink size={14} />
                </a>
              ) : (
                <Link to={b.url || '/'} className="sr-link">
                  <span>View Article</span>
                </Link>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
