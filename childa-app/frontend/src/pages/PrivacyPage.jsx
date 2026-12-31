import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function PrivacyPage() {
  return (
    <div className="hp">
      <Navbar />
      <main id="main-content" className="hp-container" style={{ padding: '2.5rem 1.5rem 4rem' }}>
        <Link to="/" className="btn btn-ghost btn-sm" style={{ marginBottom: '1.25rem' }}>
          <ArrowLeft size={15} />
          <span>Back to Home</span>
        </Link>

        <section className="card" style={{ maxWidth: 820, borderTop: '4px solid var(--primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem', color: 'var(--primary-dark)' }}>
            <ShieldCheck size={24} />
            <h1 style={{ fontSize: '1.65rem' }}>Child Privacy &amp; Data Protection</h1>
          </div>
          <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>
            CHILDA is designed with strict privacy protection for children and families.
          </p>
          <ul className="rd-list">
            <li>
              <Lock size={16} style={{ color: 'var(--primary-dark)', flexShrink: 0, marginTop: 3 }} />
              <span>All passwords are securely hashed with bcrypt and never stored in plain text.</span>
            </li>
            <li>
              <Lock size={16} style={{ color: 'var(--primary-dark)', flexShrink: 0, marginTop: 3 }} />
              <span>Child profiles, immunization records, and growth logs are private to the authenticated parent/guardian account.</span>
            </li>
            <li>
              <Lock size={16} style={{ color: 'var(--primary-dark)', flexShrink: 0, marginTop: 3 }} />
              <span>CHILDA never sells, shares, or displays children&apos;s personal data to third-party advertisers.</span>
            </li>
            <li>
              <Lock size={16} style={{ color: 'var(--primary-dark)', flexShrink: 0, marginTop: 3 }} />
              <span>Parents and guardians can update or delete child profiles and saved data at any time.</span>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
