import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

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

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Child Rights', href: '/#explore-rights' },
  { label: 'Learn', href: '/#learn-more' },
  { label: 'Quiz', href: '/#quiz' },
  { label: 'Resources', href: '/#resources' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="nb-header">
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
          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-primary btn-sm">
                Dashboard
              </Link>
              <button className="btn btn-ghost btn-sm" onClick={logout} title="Sign out">
                <LogOut size={14} />
              </button>
            </>
          ) : (
            <>
              <Link to="/auth" className="btn btn-ghost btn-sm">
                Login
              </Link>
              <Link to="/auth?mode=register" className="btn btn-primary btn-sm">
                Register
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
                <Link to="/auth" className="btn btn-ghost" onClick={closeMenu}>
                  Login
                </Link>
                <Link to="/auth?mode=register" className="btn btn-primary" onClick={closeMenu}>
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
