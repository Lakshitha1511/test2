import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, HeartHandshake, PhoneCall, ShieldAlert, ShieldCheck, UserCheck } from 'lucide-react';
import Navbar from '../components/Navbar';

const trustedAdults = [
  {
    title: 'Parents or Guardians',
    text: 'Tell your mother, father, grandparent, or guardian as soon as you feel scared or uncomfortable.',
    prompt: '“Something happened today that made me feel unsafe. Can you help me?”',
  },
  {
    title: 'Teachers & School Counselors',
    text: 'Teachers, principals, and school counselors are trained to listen kindly and keep students safe.',
    prompt: '“I need to talk to you privately about something that is bothering me.”',
  },
  {
    title: 'Doctors, Nurses & Police',
    text: 'If you are hurt or in immediate danger, a doctor, nurse, or police officer (112) can help right away.',
    prompt: '“Please help me, I am not safe.”',
  },
];

const verifiedResources = [
  {
    name: 'Childline India — 1098',
    desc: 'Free, confidential 24/7 emergency helpline for any child in need of care or protection.',
    url: 'https://www.childlineindia.org/',
  },
  {
    name: 'NCPCR (National Commission for Protection of Child Rights)',
    desc: 'Official Government of India body for child rights protection and complaints.',
    url: 'https://ncpcr.gov.in/',
  },
  {
    name: 'Ministry of Women & Child Development (MWCD)',
    desc: 'Government programs, schemes, and child welfare policies.',
    url: 'https://wcd.nic.in/',
  },
  {
    name: 'National Cyber Crime Portal (1930)',
    desc: 'Report online bullying, harassment, or unsafe digital behavior.',
    url: 'https://cybercrime.gov.in/',
  },
];

export default function SupportPage() {
  return (
    <div className="hp">
      <Navbar />

      <main className="hp-container" style={{ padding: '2.5rem 1.5rem 4rem' }}>
        <Link to="/" className="btn btn-ghost btn-sm" style={{ marginBottom: '1.25rem' }}>
          <ArrowLeft size={15} />
          <span>Back to Home</span>
        </Link>

        <section className="hp-help-banner" style={{ marginBottom: '1.75rem' }}>
          <div>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', marginBottom: '0.6rem' }}>
              24/7 Free &amp; Confidential
            </span>
            <h1>How to Seek Help in Unsafe Situations</h1>
            <p>
              You are never alone. If anyone hurts you, scares you, or asks you to keep a bad secret,
              reach out to a trusted adult or call <strong>Childline 1098</strong> immediately.
            </p>
          </div>
          <div className="hp-help-actions">
            <a href="tel:1098" className="btn hp-btn-light">
              <PhoneCall size={18} />
              <span>Call Childline: 1098</span>
            </a>
            <a href="tel:112" className="btn hp-btn-outline-light">
              Emergency: 112
            </a>
          </div>
        </section>

        <section className="card" style={{ marginBottom: '1.5rem', borderTop: '4px solid #0d9488' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
            <ShieldCheck size={20} style={{ verticalAlign: 'middle', marginRight: 8, color: '#0d9488' }} />
            3 Simple Steps to Stay Safe
          </h2>
          <div className="aw-grid">
            <div className="aw-box">
              <h4>1. Move to a Safe Place</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
                Step away from the unsafe person or situation and go where other people or trusted adults are present.
              </p>
            </div>
            <div className="aw-box">
              <h4>2. Say “NO” Clearly</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
                Your body and feelings matter. You always have the right to say “NO” to anything that feels wrong.
              </p>
            </div>
            <div className="aw-box">
              <h4>3. Tell a Trusted Adult</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
                Never keep scary secrets. If the first adult does not listen, keep telling another trusted adult until you get help.
              </p>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '1.75rem' }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.85rem' }}>
            <UserCheck size={20} style={{ verticalAlign: 'middle', marginRight: 8, color: '#0284c7' }} />
            Who Are Trusted Adults?
          </h2>
          <div className="laws-grid">
            {trustedAdults.map((item) => (
              <article key={item.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <h3 style={{ fontSize: '1.08rem', color: 'var(--primary-dark)' }}>{item.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)', flex: 1 }}>{item.text}</p>
                <div className="lm-example">{item.prompt}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>
            <HeartHandshake size={20} style={{ verticalAlign: 'middle', marginRight: 8, color: '#4f46e5' }} />
            Verified Support Resources
          </h2>
          <div className="sr-results">
            {verifiedResources.map((res) => (
              <article key={res.name} className="sr-item">
                <h3>{res.name}</h3>
                <p>{res.desc}</p>
                <a href={res.url} target="_blank" rel="noopener noreferrer" className="sr-link">
                  <span>Visit Official Website</span>
                  <ExternalLink size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
