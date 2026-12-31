import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  HeartPulse,
  HelpCircle,
  MessageCircleHeart,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar, { ChildaLogo } from '../components/Navbar';
import AwarenessSection from '../components/AwarenessSection';
import IndianLawsSection from '../components/IndianLawsSection';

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
    id: 'education',
    icon: BookOpen,
    title: 'Education',
    accent: '#0284c7',
    bg: '#e0f2fe',
    text: 'Every child has the right to quality learning, curiosity, and equal opportunities to grow.',
    details:
      'Education empowers children with knowledge, creativity, and confidence. It includes access to safe schools, books, play-based learning, and support to reach developmental milestones.',
    art: (
      <svg viewBox="0 0 120 72" fill="none" className="rc-art" aria-hidden="true">
        <rect x="14" y="18" width="40" height="38" rx="6" fill="#0284c7" opacity="0.18" />
        <rect x="20" y="14" width="40" height="38" rx="6" fill="#0284c7" opacity="0.85" />
        <path d="M60 18c8-5 24-5 36 0v34c-12-5-28-5-36 0V18z" fill="#38bdf8" />
        <circle cx="96" cy="20" r="8" fill="#fde68a" />
      </svg>
    ),
  },
  {
    id: 'health',
    icon: HeartPulse,
    title: 'Health',
    accent: '#0d9488',
    bg: '#ccfbf1',
    text: 'Timely immunizations, balanced nutrition, clean water, and regular medical care.',
    details:
      'Good health is the foundation of a happy childhood. Families can track vaccines, height and weight growth, wellness checkups, and daily nutrition to keep children thriving.',
    art: (
      <svg viewBox="0 0 120 72" fill="none" className="rc-art" aria-hidden="true">
        <circle cx="60" cy="36" r="28" fill="#0d9488" opacity="0.15" />
        <path d="M60 54s-20-11-20-25a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 14-20 25-20 25z" fill="#0d9488" />
        <path d="M46 35h8l4-8 5 15 4-7h7" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'protection',
    icon: ShieldCheck,
    title: 'Protection',
    accent: '#4f46e5',
    bg: '#e0e7ff',
    text: 'Safety from harm, abuse, neglect, and exploitation in every home and community.',
    details:
      'Every child deserves to feel safe and cared for. Protection means knowing trusted adults, understanding personal boundaries, and having immediate access to emergency helplines like 1098.',
    art: (
      <svg viewBox="0 0 120 72" fill="none" className="rc-art" aria-hidden="true">
        <circle cx="60" cy="36" r="28" fill="#4f46e5" opacity="0.14" />
        <path d="M60 12l24 9v18c0 14-10 22-24 27-14-5-24-13-24-27V21l24-9z" fill="#4f46e5" />
        <path d="M50 36l7 7 14-14" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'participation',
    icon: MessageCircleHeart,
    title: 'Participation',
    accent: '#d97706',
    bg: '#fef3c7',
    text: 'Freedom to express thoughts, ask questions, and be respected in decisions affecting them.',
    details:
      'Children have valuable ideas and feelings. Encouraging participation helps them build confidence, empathy, and leadership while ensuring their voices are genuinely heard.',
    art: (
      <svg viewBox="0 0 120 72" fill="none" className="rc-art" aria-hidden="true">
        <rect x="20" y="16" width="52" height="32" rx="12" fill="#f59e0b" />
        <rect x="52" y="28" width="48" height="28" rx="12" fill="#fbbf24" />
        <circle cx="38" cy="32" r="3" fill="#fff" />
        <circle cx="48" cy="32" r="3" fill="#fff" />
        <circle cx="58" cy="32" r="3" fill="#fff" />
      </svg>
    ),
  },
];

export default function HomePage() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <div className="hp" id="home">
      <Navbar />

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
            {rightsCards.map((cat) => {
              const Icon = cat.icon;
              return (
                <article key={cat.id} className="hp-card rc-card">
                  <div className="rc-art-wrap" style={{ background: cat.bg }}>
                    {cat.art}
                  </div>
                  <div className="hp-card-icon" style={{ background: cat.bg, color: cat.accent }}>
                    <Icon size={22} />
                  </div>
                  <h3>{cat.title}</h3>
                  <p style={{ flex: 1 }}>{cat.text}</p>
                  <Link
                    to={`/rights/${cat.id}`}
                    className="btn rc-read-btn"
                    style={{ color: cat.accent, borderColor: cat.bg, background: cat.bg }}
                  >
                    <span>Read More</span>
                    <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {activeCategory && (
        <div className="rc-modal-backdrop" onClick={() => setActiveCategory(null)}>
          <div className="card rc-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.3rem', color: activeCategory.accent }}>{activeCategory.title}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setActiveCategory(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>
            <div className="rc-art-wrap" style={{ background: activeCategory.bg, marginBottom: '1rem' }}>
              {activeCategory.art}
            </div>
            <p style={{ color: 'var(--text)', marginBottom: '1.15rem' }}>{activeCategory.details}</p>
            <button className="btn btn-primary" onClick={() => setActiveCategory(null)}>
              Got it
            </button>
          </div>
        </div>
      )}

      <AwarenessSection />

      <IndianLawsSection />

      <section id="learn-more" className="hp-section">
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
          <div className="hp-help-banner" id="contact">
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
