import React, { useEffect, useState } from 'react';
import { Baby, Calendar, CheckCircle2, Syringe } from 'lucide-react';
import api from '../api';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/dashboard')
      .then((res) => setData(res.data))
      .catch(() => setError('Could not load dashboard summary.'));
  }, []);

  if (error) return <div className="error-box">{error}</div>;
  if (!data) return <div className="empty-state">Loading dashboard...</div>;

  const { stats, upcomingAppointments, recentActivities } = data;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of your children&apos;s health, vaccines, growth, and daily activities.</p>
        </div>
      </div>

      <div className="grid-4">
        <div className="card stat-card">
          <div className="stat-icon"><Baby size={22} /></div>
          <div>
            <div className="stat-value">{stats.childrenCount}</div>
            <div className="stat-label">Children Profiles</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon"><Syringe size={22} /></div>
          <div>
            <div className="stat-value">{stats.pendingVaccines}</div>
            <div className="stat-label">Pending Vaccines</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon"><CheckCircle2 size={22} /></div>
          <div>
            <div className="stat-value">{stats.completedVaccines}</div>
            <div className="stat-label">Completed Vaccines</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon"><Calendar size={22} /></div>
          <div>
            <div className="stat-value">{stats.upcomingAppointmentsCount}</div>
            <div className="stat-label">Upcoming Appointments</div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '0.75rem' }}>Upcoming Appointments</h3>
          {upcomingAppointments.length === 0 ? (
            <div className="empty-state">No upcoming appointments scheduled.</div>
          ) : (
            upcomingAppointments.map((appt) => (
              <div key={appt._id} className="list-item">
                <div>
                  <strong>{appt.title}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                    {appt.child?.name} {appt.doctor ? `• ${appt.doctor}` : ''}
                  </div>
                </div>
                <span className="badge badge-info">
                  {new Date(appt.date).toLocaleDateString()}
                </span>
              </div>
            ))
          )}
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '0.75rem' }}>Recent Activities</h3>
          {recentActivities.length === 0 ? (
            <div className="empty-state">No activity logs recorded yet.</div>
          ) : (
            recentActivities.map((log) => (
              <div key={log._id} className="list-item">
                <div>
                  <strong>{log.title}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                    {log.child?.name} • {log.category}
                  </div>
                </div>
                <span className="badge badge-success">{log.durationMinutes || 0} min</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
