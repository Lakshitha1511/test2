import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Activity,
  Baby,
  Calendar,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Ruler,
  Syringe,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/children', label: 'Children', icon: Baby },
  { to: '/immunizations', label: 'Immunizations', icon: Syringe },
  { to: '/growth', label: 'Growth', icon: Ruler },
  { to: '/activities', label: 'Activities', icon: Activity },
  { to: '/appointments', label: 'Appointments', icon: Calendar },
];

export default function Layout() {
  const { user, logout } = useAuth();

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
          <button className="btn btn-ghost btn-sm" onClick={logout}>
            <LogOut size={15} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
