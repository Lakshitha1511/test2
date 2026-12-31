import React, { useEffect, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import api from '../api';

export default function AppointmentsPage() {
  const [children, setChildren] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ child: '', title: '', doctor: '', location: '', date: '' });

  const load = async () => {
    const [cRes, aRes] = await Promise.all([api.get('/children'), api.get('/appointments')]);
    setChildren(cRes.data);
    setAppointments(aRes.data);
    if (!form.child && cRes.data.length) {
      setForm((f) => ({ ...f, child: cRes.data[0]._id }));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/appointments', form);
    setForm((f) => ({ ...f, title: '', doctor: '', location: '', date: '' }));
    load();
  };

  const markCompleted = async (id) => {
    await api.put(`/appointments/${id}`, { status: 'Completed' });
    load();
  };

  const handleDelete = async (id) => {
    await api.delete(`/appointments/${id}`);
    load();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Appointments</h1>
          <p>Keep track of pediatric checkups and specialist visits.</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ marginBottom: '0.85rem' }}>Schedule Appointment</h3>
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
              <label>Title</label>
              <input required placeholder="Annual Checkup" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="field">
              <label>Doctor</label>
              <input placeholder="Dr. Meera Nair" value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} />
            </div>
            <div className="field">
              <label>Location</label>
              <input placeholder="City Clinic" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div className="field">
              <label>Date &amp; Time</label>
              <input type="datetime-local" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={!children.length}>Schedule</button>
        </form>
      </div>

      <div className="card table-wrap">
        {appointments.length === 0 ? (
          <div className="empty-state">No appointments scheduled.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Child</th>
                <th>Title</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a._id}>
                  <td>{a.child?.name}</td>
                  <td><strong>{a.title}</strong></td>
                  <td>{a.doctor || '—'}</td>
                  <td>{new Date(a.date).toLocaleString()}</td>
                  <td>
                    <span className={`badge ${a.status === 'Completed' ? 'badge-success' : 'badge-info'}`}>
                      {a.status}
                    </span>
                  </td>
                  <td style={{ display: 'flex', gap: '0.4rem' }}>
                    {a.status !== 'Completed' && (
                      <button className="btn btn-primary btn-sm" onClick={() => markCompleted(a._id)}>
                        <Check size={14} />
                      </button>
                    )}
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a._id)}>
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
