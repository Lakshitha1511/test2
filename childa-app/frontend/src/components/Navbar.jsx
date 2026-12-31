import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export function ChildaLogo({ size = 36 }) {
  return (
    <span className="hp-logo">
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="url(#childaNavGrad)" />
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
          <linearGradient id="childaNavGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0D9488" />
            <stop offset="1" stopColor="#0284C7" />
          </linearGradient>
        </defs>
      </svg>
      <span>CHILDA</span>
    </span>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { label: t.nav.home, href: '/#home' },
    { label: t.nav.about, href: '/#about' },
    { label: t.nav.rights, href: '/#explore-rights' },
    { label: t.nav.learn, href: '/#learn-more' },
    { label: t.nav.quiz, href: '/#quiz' },
    { label: t.nav.resources, href: '/#resources' },
    { label: t.nav.contact, href: '/support' },
  ];

  const closeMenu = () => setOpen(false);

  return (
    <header className="nb-header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="hp-container nb-inner">
        <Link to="/" onClick={closeMenu} aria-label="CHILDA Home">
          <ChildaLogo />
        </Link>

        <nav className="nb-links" aria-label="Main navigation">
          {links.map((item) => (
            <a key={item.label} href={item.href} className="nb-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nb-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={toggleLang}
            title="Switch Language"
            aria-label="Switch Language"
          >
            <Globe size={14} />
            <span>{lang === 'en' ? 'தமிழ்' : 'EN'}</span>
          </button>
          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-primary btn-sm">
                {t.nav.dashboard}
              </Link>
              <button className="btn btn-ghost btn-sm" onClick={logout} title={t.nav.signOut}>
                <LogOut size={14} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                {t.nav.login}
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                {t.nav.register}
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="nb-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="nb-mobile">
          {links.map((item) => (
            <a key={item.label} href={item.href} className="nb-mobile-link" onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <div className="nb-mobile-actions">
            {user ? (
              <>
                <Link to="/dashboard" className="btn btn-primary" onClick={closeMenu}>
                  Dashboard
                </Link>
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost" onClick={closeMenu}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary" onClick={closeMenu}>
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
