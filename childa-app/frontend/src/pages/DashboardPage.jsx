import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Baby, Bell, Bookmark, BookOpen, Calendar, CheckCircle2, Syringe, Trophy } from 'lucide-react';
import api from '../api';

const TOTAL_LESSONS = 4;

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [error, setError] = useState('');

  const completedLessons = (() => {
    try {
      return JSON.parse(localStorage.getItem('childa_completed_lessons') || '[]');
    } catch {
      return [];
    }
  })();

  const quizLast = (() => {
    try {
      return JSON.parse(localStorage.getItem('childa_quiz_last') || 'null');
    } catch {
      return null;
    }
  })();

  const quizBest = Number(localStorage.getItem('childa_quiz_best') || 0);
  const lessonPct = Math.round((completedLessons.length / TOTAL_LESSONS) * 100);

  useEffect(() => {
    Promise.all([api.get('/dashboard'), api.get('/bookmarks'), api.get('/announcements')])
      .then(([dashRes, bmRes, annRes]) => {
        setData(dashRes.data);
        setBookmarks(bmRes.data || []);
        setAnnouncements(annRes.data || []);
      })
      .catch(() => setError('Could not load dashboard summary.'));
  }, []);

  if (error) return <div className="error-box">{error}</div>;
  if (!data) return <div className="empty-state">Loading dashboard...</div>;

  const { stats, upcomingAppointments } = data;

  const achievements = [
    {
      title: 'First Step',
      desc: 'Complete your first learning lesson',
      unlocked: completedLessons.length >= 1,
    },
    {
      title: 'Rights Scholar',
      desc: 'Complete all 4 learning lessons',
      unlocked: completedLessons.length >= TOTAL_LESSONS,
    },
    {
      title: 'Quiz Champion',
      desc: 'Score 80%+ on the Child Rights Quiz',
      unlocked: quizBest >= 80,
    },
    {
      title: 'Collector',
      desc: 'Bookmark at least 1 article or law',
      unlocked: bookmarks.length >= 1,
    },
  ];

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const quizOffset = circumference - (quizBest / 100) * circumference;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Your learning progress, quiz scores, bookmarked articles, and child care overview.</p>
        </div>
      </div>

      <div className="grid-4">
        <div className="card stat-card">
          <div className="stat-icon"><BookOpen size={22} /></div>
          <div>
            <div className="stat-value">{completedLessons.length}/{TOTAL_LESSONS}</div>
            <div className="stat-label">Completed Lessons ({lessonPct}%)</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon"><Trophy size={22} /></div>
          <div>
            <div className="stat-value">{quizBest}%</div>
            <div className="stat-label">Best Quiz Score</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon"><Bookmark size={22} /></div>
          <div>
            <div className="stat-value">{bookmarks.length}</div>
            <div className="stat-label">Bookmarked Articles</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon"><Baby size={22} /></div>
          <div>
            <div className="stat-value">{stats.childrenCount}</div>
            <div className="stat-label">Children Profiles</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Bell size={18} style={{ color: 'var(--primary-dark)' }} />
          <span>Announcements &amp; Child Rights Updates</span>
        </h3>
        {announcements.length === 0 ? (
          <div className="empty-state" style={{ padding: '1rem' }}>No announcements at the moment.</div>
        ) : (
          announcements.slice(0, 5).map((a) => (
            <div key={a._id} className="list-item">
              <div>
                <strong>{a.title}</strong>
                <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{a.message}</div>
              </div>
              <span className={`badge ${a.priority === 'urgent' ? 'badge-danger' : a.priority === 'important' ? 'badge-warning' : 'badge-info'}`}>
                {a.priority}
              </span>
            </div>
          ))
        )}
      </div>

      <div className="grid-2" style={{ marginBottom: '1.25rem' }}>
        <div className="card">
          <h3 style={{ marginBottom: '0.85rem' }}>Learning Progress</h3>
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '0.35rem' }}>
              <span>Lessons Completed</span>
              <strong>{lessonPct}%</strong>
            </div>
            <div className="lm-bar-track">
              <div className="lm-bar-fill" style={{ width: `${lessonPct}%` }} />
            </div>
          </div>

          <div className="dash-donut-row">
            <svg width="96" height="96" viewBox="0 0 96 96" aria-label={`Best quiz score ${quizBest}%`}>
              <circle cx="48" cy="48" r={radius} stroke="#e2e8f0" strokeWidth="9" fill="none" />
              <circle
                cx="48"
                cy="48"
                r={radius}
                stroke="#0d9488"
                strokeWidth="9"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={quizOffset}
                strokeLinecap="round"
                transform="rotate(-90 48 48)"
              />
              <text x="48" y="53" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0f172a">
                {quizBest}%
              </text>
            </svg>
            <div>
              <strong>Quiz Performance</strong>
              <p style={{ fontSize: '0.86rem', color: 'var(--muted)', marginTop: '0.2rem' }}>
                {quizLast
                  ? `Last attempt: ${quizLast.score}/${quizLast.total} (${quizLast.percent}%)`
                  : 'No quiz attempt recorded yet.'}
              </p>
              <a href="/#quiz" className="sr-link" style={{ marginTop: '0.35rem' }}>
                Take / Retake Quiz
              </a>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '0.85rem' }}>Achievements</h3>
          <div className="dash-ach-grid">
            {achievements.map((a) => (
              <div key={a.title} className={`dash-ach ${a.unlocked ? 'unlocked' : ''}`}>
                <Award size={20} />
                <div>
                  <strong>{a.title}</strong>
                  <span>{a.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h3>Bookmarked Articles</h3>
            <Link to="/bookmarks" className="sr-link">View All</Link>
          </div>
          {bookmarks.length === 0 ? (
            <div className="empty-state">No bookmarked articles yet.</div>
          ) : (
            bookmarks.slice(0, 4).map((b) => (
              <div key={b._id} className="list-item">
                <div>
                  <strong>{b.title}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{b.category}</div>
                </div>
                <Link to={b.url || '/bookmarks'} className="badge badge-info">Open</Link>
              </div>
            ))
          )}
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '0.75rem' }}>Health &amp; Appointments</h3>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            <span className="badge badge-warning"><Syringe size={12} style={{ verticalAlign: 'middle' }} /> {stats.pendingVaccines} Pending Vaccines</span>
            <span className="badge badge-success"><CheckCircle2 size={12} style={{ verticalAlign: 'middle' }} /> {stats.completedVaccines} Completed</span>
            <span className="badge badge-info"><Calendar size={12} style={{ verticalAlign: 'middle' }} /> {stats.upcomingAppointmentsCount} Upcoming</span>
          </div>
          {upcomingAppointments.length === 0 ? (
            <div className="empty-state">No upcoming appointments scheduled.</div>
          ) : (
            upcomingAppointments.map((appt) => (
              <div key={appt._id} className="list-item">
                <div>
                  <strong>{appt.title}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{appt.child?.name}</div>
                </div>
                <span className="badge badge-info">{new Date(appt.date).toLocaleDateString()}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
