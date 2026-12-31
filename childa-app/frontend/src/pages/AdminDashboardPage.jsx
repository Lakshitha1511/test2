import React, { useEffect, useState } from 'react';
import { BookOpen, MessageSquare, ShieldCheck, Trash2, Users } from 'lucide-react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState('content');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [resources, setResources] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [annForm, setAnnForm] = useState({ title: '', priority: 'info', message: '' });
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    title: '',
    type: 'Article',
    category: 'Child Rights',
    description: '',
    url: '',
  });

  const loadAll = async () => {
    try {
      const [sRes, uRes, rRes, fRes, aRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/resources'),
        api.get('/admin/feedback'),
        api.get('/announcements'),
      ]);
      setStats(sRes.data);
      setUsers(uRes.data);
      setResources(rRes.data);
      setFeedback(fRes.data);
      setAnnouncements(aRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load admin data.');
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') loadAll();
  }, [user]);

  if (user?.role !== 'admin') {
    return (
      <div className="card empty-state">
        <ShieldCheck size={28} style={{ color: 'var(--danger)', marginBottom: '0.5rem' }} />
        <h3>Admin Access Required</h3>
        <p>You need an administrator account to view this dashboard.</p>
      </div>
    );
  }

  const addResource = async (e) => {
    e.preventDefault();
    await api.post('/admin/resources', form);
    setForm({ title: '', type: 'Article', category: 'Child Rights', description: '', url: '' });
    loadAll();
  };

  const deleteResource = async (id) => {
    await api.delete(`/admin/resources/${id}`);
    loadAll();
  };

  const changeRole = async (id, role) => {
    await api.patch(`/admin/users/${id}/role`, { role });
    loadAll();
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user account?')) return;
    await api.delete(`/admin/users/${id}`);
    loadAll();
  };

  const addAnnouncement = async (e) => {
    e.preventDefault();
    await api.post('/announcements', annForm);
    setAnnForm({ title: '', priority: 'info', message: '' });
    loadAll();
  };

  const deleteAnnouncement = async (id) => {
    await api.delete(`/announcements/${id}`);
    loadAll();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage users, educational content, and monitor community feedback.</p>
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      {stats && (
        <div className="grid-4">
          <div className="card stat-card">
            <div className="stat-icon"><Users size={22} /></div>
            <div>
              <div className="stat-value">{stats.usersCount}</div>
              <div className="stat-label">Total Users</div>
            </div>
          </div>
          <div className="card stat-card">
            <div className="stat-icon"><BookOpen size={22} /></div>
            <div>
              <div className="stat-value">{stats.resourcesCount}</div>
              <div className="stat-label">Managed Resources</div>
            </div>
          </div>
          <div className="card stat-card">
            <div className="stat-icon"><MessageSquare size={22} /></div>
            <div>
              <div className="stat-value">{stats.feedbackCount}</div>
              <div className="stat-label">Feedback Messages</div>
            </div>
          </div>
          <div className="card stat-card">
            <div className="stat-icon"><ShieldCheck size={22} /></div>
            <div>
              <div className="stat-value">{stats.bookmarksCount}</div>
              <div className="stat-label">Saved Bookmarks</div>
            </div>
          </div>
        </div>
      )}

      <div className="rd-tabs" style={{ marginBottom: '1rem' }}>
        <button className={`btn btn-sm ${tab === 'content' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTab('content')}>
          Content Management
        </button>
        <button className={`btn btn-sm ${tab === 'users' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTab('users')}>
          User Management
        </button>
        <button className={`btn btn-sm ${tab === 'feedback' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTab('feedback')}>
          Feedback Monitoring
        </button>
        <button className={`btn btn-sm ${tab === 'announcements' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTab('announcements')}>
          Announcements
        </button>
      </div>

      {tab === 'content' && (
        <>
          <div className="card" style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ marginBottom: '0.85rem' }}>Add Article, Law, or Education Resource</h3>
            <form onSubmit={addResource}>
              <div className="form-grid">
                <div className="field">
                  <label>Title</label>
                  <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>
                <div className="field">
                  <label>Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    <option>Article</option>
                    <option>Law</option>
                    <option>Education</option>
                    <option>Video</option>
                  </select>
                </div>
                <div className="field">
                  <label>Category</label>
                  <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
                </div>
                <div className="field">
                  <label>URL (optional)</label>
                  <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://..." />
                </div>
              </div>
              <div className="field" style={{ marginBottom: '0.85rem' }}>
                <label>Description</label>
                <textarea rows={2} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <button className="btn btn-primary" type="submit">Publish Resource</button>
            </form>
          </div>

          <div className="card table-wrap">
            {resources.length === 0 ? (
              <div className="empty-state">No managed resources yet.</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {resources.map((r) => (
                    <tr key={r._id}>
                      <td><strong>{r.title}</strong></td>
                      <td><span className="badge badge-info">{r.type}</span></td>
                      <td>{r.category}</td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteResource(r._id)}>
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {tab === 'users' && (
        <div className="card table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td><strong>{u.name}</strong></td>
                  <td>{u.email}</td>
                  <td>
                    <select value={u.role} onChange={(e) => changeRole(u._id, e.target.value)}>
                      <option value="parent">parent</option>
                      <option value="caregiver">caregiver</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td>
                    {u._id !== user.id && (
                      <button className="btn btn-danger btn-sm" onClick={() => deleteUser(u._id)}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'feedback' && (
        <div className="card table-wrap">
          {feedback.length === 0 ? (
            <div className="empty-state">No contact/feedback messages yet.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {feedback.map((f) => (
                  <tr key={f._id}>
                    <td><strong>{f.name}</strong></td>
                    <td>{f.email}</td>
                    <td>{f.subject}</td>
                    <td>{f.message}</td>
                    <td>{new Date(f.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
      {tab === 'announcements' && (
        <>
          <div className="card" style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ marginBottom: '0.85rem' }}>Publish Announcement</h3>
            <form onSubmit={addAnnouncement}>
              <div className="form-grid">
                <div className="field">
                  <label>Title</label>
                  <input required value={annForm.title} onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })} />
                </div>
                <div className="field">
                  <label>Priority</label>
                  <select value={annForm.priority} onChange={(e) => setAnnForm({ ...annForm, priority: e.target.value })}>
                    <option value="info">info</option>
                    <option value="important">important</option>
                    <option value="urgent">urgent</option>
                  </select>
                </div>
              </div>
              <div className="field" style={{ marginBottom: '0.85rem' }}>
                <label>Message</label>
                <textarea rows={2} required value={annForm.message} onChange={(e) => setAnnForm({ ...annForm, message: e.target.value })} />
              </div>
              <button className="btn btn-primary" type="submit">Publish Announcement</button>
            </form>
          </div>

          <div className="card table-wrap">
            {announcements.length === 0 ? (
              <div className="empty-state">No announcements published yet.</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Message</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {announcements.map((a) => (
                    <tr key={a._id}>
                      <td><strong>{a.title}</strong></td>
                      <td>
                        <span className={`badge ${a.priority === 'urgent' ? 'badge-danger' : a.priority === 'important' ? 'badge-warning' : 'badge-info'}`}>
                          {a.priority}
                        </span>
                      </td>
                      <td>{a.message}</td>
                      <td>{new Date(a.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteAnnouncement(a._id)}>
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
}
