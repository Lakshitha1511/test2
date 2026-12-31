import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LogoutPage() {
  const { logout } = useAuth();

  useEffect(() => {
    logout();
  }, []);

  return (
    <div className="auth-page">
      <div className="card auth-card" style={{ textAlign: 'center' }}>
        <div style={{ display: 'inline-grid', placeItems: 'center', width: 52, height: 52, borderRadius: '50%', background: '#dcfce7', color: '#166534', marginBottom: '0.85rem' }}>
          <CheckCircle2 size={28} />
        </div>
        <h2 style={{ marginBottom: '0.35rem' }}>You have been signed out</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '1.25rem', fontSize: '0.92rem' }}>
          Your session has ended safely.
        </p>
        <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/login" className="btn btn-primary">Login Again</Link>
          <Link to="/" className="btn btn-ghost">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
