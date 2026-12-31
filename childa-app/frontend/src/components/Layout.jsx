import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Activity,
  Baby,
  Bookmark,
  Calendar,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Ruler,
  ShieldCheck,
  Syringe,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const { lang, toggleLang, t } = useLanguage();

  const navItems = [
    { to: '/dashboard', label: t.sidebar.dashboard, icon: LayoutDashboard, end: true },
    { to: '/children', label: t.sidebar.children, icon: Baby },
    { to: '/immunizations', label: t.sidebar.immunizations, icon: Syringe },
    { to: '/growth', label: t.sidebar.growth, icon: Ruler },
    { to: '/activities', label: t.sidebar.activities, icon: Activity },
    { to: '/appointments', label: t.sidebar.appointments, icon: Calendar },
    { to: '/bookmarks', label: 'My Bookmarks', icon: Bookmark },
    ...(user?.role === 'admin' ? [{ to: '/admin', label: 'Admin', icon: ShieldCheck }] : []),
  ];

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-badge">
            <HeartPulse size={20} />
          </span>
          <span>CHILDA</span>
        </div>

        <nav className="nav">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-pill">
            <strong>{user?.name}</strong>
            <span>{user?.email}</span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={toggleLang}>
            <span>{lang === 'en' ? 'தமிழ்' : 'English'}</span>
          </button>
          <button className="btn btn-ghost btn-sm" onClick={logout}>
            <LogOut size={15} />
            <span>{t.sidebar.signOut}</span>
          </button>
        </div>
      </aside>

      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
