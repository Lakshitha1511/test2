import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  HelpCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function ChildaLogo({ size = 38 }) {
  return (
    <div className="hp-logo">
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="url(#childaGrad)" />
        <circle cx="24" cy="17" r="6" fill="#FFFFFF" />
        <path
          d="M14 34c0-5.523 4.477-10 10-10s10 4.477 10 10"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M18 14c1.5-2.5 4-4 6-4s4.5 1.5 6 4"
          stroke="#FDE68A"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="childaGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0D9488" />
            <stop offset="1" stopColor="#0284C7" />
          </linearGradient>
        </defs>
      </svg>
      <span>CHILDA</span>
    </div>
  );
}

function HeroIllustration() {
  return (
    <svg viewBox="0 0 520 400" fill="none" className="hp-illustration" aria-label="Child care and protection illustration">
      <defs>
        <linearGradient id="bgBlob" x1="60" y1="20" x2="460" y2="380" gradientUnits="userSpaceOnUse">
          <stop stopColor="#CCFBF1" />
          <stop offset="0.55" stopColor="#E0F2FE" />
          <stop offset="1" stopColor="#FEF3C7" />
        </linearGradient>
        <linearGradient id="shieldGrad" x1="180" y1="80" x2="340" y2="310" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0D9488" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      <ellipse cx="260" cy="205" rx="220" ry="165" fill="url(#bgBlob)" />
      <circle cx="95" cy="95" r="22" fill="#FDE68A" opacity="0.9" />
      <circle cx="430" cy="110" r="14" fill="#99F6E4" />
      <circle cx="410" cy="300" r="18" fill="#BAE6FD" />

      {/* Central protective shield */}
      <path
        d="M260 66L348 102V196C348 258 308 302 260 326C212 302 172 258 172 196V102L260 66Z"
        fill="url(#shieldGrad)"
      />
      <path
        d="M260 88L328 116V192C328 240 298 276 260 297C222 276 192 240 192 192V116L260 88Z"
        fill="#FFFFFF"
        fillOpacity="0.16"
      />

      {/* Happy child emblem inside shield */}
      <circle cx="260" cy="162" r="26" fill="#FFFFFF" />
      <circle cx="251" cy="160" r="3" fill="#0F172A" />
      <circle cx="269" cy="160" r="3" fill="#0F172A" />
      <path d="M251 171C254 176 266 176 269 171" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M222 246C222 219 239 201 260 201C281 201 298 219 298 246"
        stroke="#FFFFFF"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Floating cards */}
      <g transform="translate(56, 212)">
        <rect width="128" height="66" rx="16" fill="#FFFFFF" />
        <rect x="14" y="16" width="34" height="34" rx="10" fill="#CCFBF1" />
        <path d="M25 33L30 38L39 28" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="58" y="21" width="52" height="9" rx="4.5" fill="#0F172A" opacity="0.85" />
        <rect x="58" y="36" width="38" height="7" rx="3.5" fill="#94A3B8" />
      </g>

      <g transform="translate(336, 178)">
        <rect width="136" height="66" rx="16" fill="#FFFFFF" />
        <rect x="14" y="16" width="34" height="34" rx="10" fill="#FEF3C7" />
        <circle cx="31" cy="33" r="8" fill="#D97706" />
        <rect x="58" y="21" width="58" height="9" rx="4.5" fill="#0F172A" opacity="0.85" />
        <rect x="58" y="36" width="42" height="7" rx="3.5" fill="#94A3B8" />
      </g>
    </svg>
  );
}

const rightsCards = [
  {
    icon: ShieldCheck,
    title: 'Right to Protection',
    text: 'Every child deserves safety from harm, neglect, and exploitation in every environment.',
  },
  {
    icon: BookOpen,
    title: 'Right to Education',
    text: 'Access to joyful learning, developmental milestones, and equal opportunities to grow.',
  },
  {
    icon: Sun,
    title: 'Right to Health',
    text: 'Timely immunizations, proper nutrition, regular checkups, and compassionate care.',
  },
  {
    icon: HeartHandshake,
    title: 'Right to Be Heard',
    text: 'Respect for every child’s voice, dignity, and emotional well-being.',
  },
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="hp">
      <header className="hp-nav">
        <div className="hp-container hp-nav-inner">
          <Link to="/">
            <ChildaLogo />
          </Link>

          <nav className="hp-nav-links">
            <a href="#explore-rights">Rights</a>
            <a href="#learn-more">Learn More</a>
            <a href="#get-help">Get Help</a>
            {user ? (
              <Link to="/dashboard" className="btn btn-primary btn-sm">
                Dashboard
              </Link>
            ) : (
              <Link to="/auth" className="btn btn-primary btn-sm">
                Sign In
              </Link>
            )}
          </nav>
        </div>
      </header>

      <section className="hp-hero">
        <div className="hp-container hp-hero-grid">
          <div className="hp-hero-copy">
            <span className="hp-badge">
              <Sparkles size={14} /> Welcome to CHILDA
            </span>
            <h1>
              Protecting Every Child’s <span className="hp-accent">Rights, Health &amp; Future</span>
            </h1>
            <p>
              Welcome to CHILDA — your trusted companion for child rights awareness, immunization
              tracking, healthy growth, and immediate support whenever families need help.
            </p>
            <div className="hp-cta-group">
              <a href="#explore-rights" className="btn hp-btn-primary">
                <ShieldCheck size={18} />
                <span>Explore Rights</span>
                <ArrowRight size={16} />
              </a>
              <a href="#learn-more" className="btn hp-btn-secondary">
                <BookOpen size={18} />
                <span>Learn More</span>
              </a>
              <a href="#get-help" className="btn hp-btn-help">
                <HelpCircle size={18} />
                <span>Get Help</span>
              </a>
            </div>
          </div>

          <div className="hp-hero-art">
            <HeroIllustration />
          </div>
        </div>
      </section>

      <section id="explore-rights" className="hp-section">
        <div className="hp-container">
          <div className="hp-section-head">
            <h2>Explore Child Rights</h2>
            <p>Understand the core protections and freedoms every child is entitled to.</p>
          </div>
          <div className="hp-cards-grid">
            {rightsCards.map(({ icon: Icon, title, text }) => (
              <article key={title} className="hp-card">
                <div className="hp-card-icon">
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="learn-more" className="hp-section hp-section-alt">
        <div className="hp-container hp-learn-grid">
          <div>
            <h2>How CHILDA Supports Families</h2>
            <p style={{ color: 'var(--muted)', marginTop: '0.6rem' }}>
              Bring child health records, vaccination reminders, growth tracking, and daily
              learning milestones together in one simple, private workspace.
            </p>
            <ul className="hp-checklist">
              <li>Track immunizations and upcoming pediatric appointments</li>
              <li>Log height, weight, nutrition, and developmental activities</li>
              <li>Quick access to child rights guidance and help resources</li>
            </ul>
            <Link to={user ? '/dashboard' : '/auth'} className="btn hp-btn-primary" style={{ marginTop: '1.25rem' }}>
              {user ? 'Open Dashboard' : 'Get Started Free'}
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="hp-stats-panel">
            <div>
              <strong>24/7</strong>
              <span>Support Resources</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Family-Focused Design</span>
            </div>
            <div>
              <strong>6+</strong>
              <span>Care &amp; Tracking Tools</span>
            </div>
          </div>
        </div>
      </section>

      <section id="get-help" className="hp-section">
        <div className="hp-container">
          <div className="hp-help-banner">
            <div>
              <h2>Need Immediate Help or Guidance?</h2>
              <p>
                If a child is in danger or you need advice about child welfare, health, or rights,
                reach out to trusted local emergency or childline services right away.
              </p>
            </div>
            <div className="hp-help-actions">
              <a href="tel:1098" className="btn hp-btn-light">
                <PhoneCall size={18} />
                <span>Call Childline: 1098</span>
              </a>
              <Link to={user ? '/appointments' : '/auth'} className="btn hp-btn-outline-light">
                Book a Checkup
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="hp-footer">
        <div className="hp-container hp-footer-inner">
          <ChildaLogo size={30} />
          <p>© {new Date().getFullYear()} CHILDA — Child Health, Rights &amp; Learning Assistant.</p>
        </div>
      </footer>
    </div>
  );
}
