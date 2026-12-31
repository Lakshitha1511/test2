import React, { useEffect, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import api from '../api';

export default function ImmunizationsPage() {
  const [children, setChildren] = useState([]);
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ child: '', vaccineName: '', dose: 'Dose 1', dueDate: '', provider: '' });

  const load = async () => {
    const [cRes, iRes] = await Promise.all([api.get('/children'), api.get('/immunizations')]);
    setChildren(cRes.data);
    setItems(iRes.data);
    if (!form.child && cRes.data.length) {
      setForm((f) => ({ ...f, child: cRes.data[0]._id }));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/immunizations', form);
    setForm((f) => ({ ...f, vaccineName: '', dose: 'Dose 1', dueDate: '', provider: '' }));
    load();
  };

  const markCompleted = async (id) => {
    await api.put(`/immunizations/${id}`, { status: 'Completed', administeredDate: new Date() });
    load();
  };

  const handleDelete = async (id) => {
    await api.delete(`/immunizations/${id}`);
    load();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Immunizations</h1>
          <p>Track scheduled, completed, and overdue vaccinations.</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ marginBottom: '0.85rem' }}>Schedule Vaccine</h3>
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
              <label>Vaccine Name</label>
              <input required placeholder="MMR, DTaP, Polio" value={form.vaccineName} onChange={(e) => setForm({ ...form, vaccineName: e.target.value })} />
            </div>
            <div className="field">
              <label>Dose</label>
              <input value={form.dose} onChange={(e) => setForm({ ...form, dose: e.target.value })} />
            </div>
            <div className="field">
              <label>Due Date</label>
              <input type="date" required value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
            </div>
            <div className="field">
              <label>Provider / Clinic</label>
              <input value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={!children.length}>Add Vaccine</button>
        </form>
      </div>

      <div className="card table-wrap">
        {items.length === 0 ? (
          <div className="empty-state">No immunization records yet.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Child</th>
                <th>Vaccine</th>
                <th>Dose</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id}>
                  <td>{item.child?.name}</td>
                  <td><strong>{item.vaccineName}</strong></td>
                  <td>{item.dose}</td>
                  <td>{new Date(item.dueDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge ${item.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td style={{ display: 'flex', gap: '0.4rem' }}>
                    {item.status !== 'Completed' && (
                      <button className="btn btn-primary btn-sm" onClick={() => markCompleted(item._id)} title="Mark Completed">
                        <Check size={14} />
                      </button>
                    )}
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item._id)}>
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
