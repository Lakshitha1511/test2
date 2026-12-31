import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import api from '../api';

export default function ActivitiesPage() {
  const [children, setChildren] = useState([]);
  const [logs, setLogs] = useState([]);
  const [form, setForm] = useState({ child: '', category: 'Learning', title: '', durationMinutes: 30, description: '' });

  const load = async () => {
    const [cRes, aRes] = await Promise.all([api.get('/children'), api.get('/activities')]);
    setChildren(cRes.data);
    setLogs(aRes.data);
    if (!form.child && cRes.data.length) {
      setForm((f) => ({ ...f, child: cRes.data[0]._id }));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/activities', form);
    setForm((f) => ({ ...f, title: '', durationMinutes: 30, description: '' }));
    load();
  };

  const handleDelete = async (id) => {
    await api.delete(`/activities/${id}`);
    load();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Activities &amp; Milestones</h1>
          <p>Log daily nutrition, sleep, learning, play, and developmental milestones.</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ marginBottom: '0.85rem' }}>Log Activity</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Child</label>
              <select required value={form.child} onChange={(e) => setForm({ ...form, child: e.target.value })}>
                <option value="">Select child</option>
                {children.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option>Learning</option>
                <option>Nutrition</option>
                <option>Sleep</option>
                <option>Play</option>
                <option>Health</option>
                <option>Milestone</option>
              </select>
            </div>
            <div className="field">
              <label>Title</label>
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Reading bedtime story" />
            </div>
            <div className="field">
              <label>Duration (minutes)</label>
              <input type="number" min="0" value={form.durationMinutes} onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })} />
            </div>
            <div className="field">
              <label>Notes</label>
              <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={!children.length}>Add Activity</button>
        </form>
      </div>

      <div className="card table-wrap">
        {logs.length === 0 ? (
          <div className="empty-state">No activities logged yet.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Child</th>
                <th>Category</th>
                <th>Title</th>
                <th>Duration</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log._id}>
                  <td>{log.child?.name}</td>
                  <td><span className="badge badge-info">{log.category}</span></td>
                  <td><strong>{log.title}</strong></td>
                  <td>{log.durationMinutes} min</td>
                  <td>{new Date(log.date).toLocaleDateString()}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(log._id)}>
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
