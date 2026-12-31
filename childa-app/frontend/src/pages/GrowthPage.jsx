import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import api from '../api';

export default function GrowthPage() {
  const [children, setChildren] = useState([]);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ child: '', date: '', heightCm: '', weightKg: '', headCircumferenceCm: '', notes: '' });

  const load = async () => {
    const [cRes, gRes] = await Promise.all([api.get('/children'), api.get('/growth')]);
    setChildren(cRes.data);
    setRecords(gRes.data);
    if (!form.child && cRes.data.length) {
      setForm((f) => ({ ...f, child: cRes.data[0]._id }));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/growth', form);
    setForm((f) => ({ ...f, date: '', heightCm: '', weightKg: '', headCircumferenceCm: '', notes: '' }));
    load();
  };

  const handleDelete = async (id) => {
    await api.delete(`/growth/${id}`);
    load();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Growth Tracking</h1>
          <p>Log height, weight, and head circumference over time.</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ marginBottom: '0.85rem' }}>Add Growth Record</h3>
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
              <label>Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
            <div className="field">
              <label>Height (cm)</label>
              <input type="number" step="0.1" required value={form.heightCm} onChange={(e) => setForm({ ...form, heightCm: e.target.value })} />
            </div>
            <div className="field">
              <label>Weight (kg)</label>
              <input type="number" step="0.1" required value={form.weightKg} onChange={(e) => setForm({ ...form, weightKg: e.target.value })} />
            </div>
            <div className="field">
              <label>Head Circumference (cm)</label>
              <input type="number" step="0.1" value={form.headCircumferenceCm} onChange={(e) => setForm({ ...form, headCircumferenceCm: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={!children.length}>Save Measurement</button>
        </form>
      </div>

      <div className="card table-wrap">
        {records.length === 0 ? (
          <div className="empty-state">No growth records logged yet.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Child</th>
                <th>Date</th>
                <th>Height</th>
                <th>Weight</th>
                <th>Head Circ.</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r._id}>
                  <td>{r.child?.name}</td>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>{r.heightCm} cm</td>
                  <td>{r.weightKg} kg</td>
                  <td>{r.headCircumferenceCm ? `${r.headCircumferenceCm} cm` : '—'}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r._id)}>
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
