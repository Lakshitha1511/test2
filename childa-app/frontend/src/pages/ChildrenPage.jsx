import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import api from '../api';

const initialForm = { name: '', dateOfBirth: '', gender: 'Female', bloodGroup: '', allergies: '', notes: '' };

export default function ChildrenPage() {
  const [children, setChildren] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const load = () => api.get('/children').then((res) => setChildren(res.data));

  useEffect(() => {
    load().catch(() => setError('Failed to load children.'));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/children', form);
      setForm(initialForm);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add child.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this child profile and all related records?')) return;
    await api.delete(`/children/${id}`);
    load();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Children</h1>
          <p>Manage child profiles, allergies, and medical notes.</p>
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ marginBottom: '0.85rem' }}>Add Child Profile</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Full Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
              <label>Date of Birth</label>
              <input type="date" required value={form.dateOfBirth} onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })} />
            </div>
            <div className="field">
              <label>Gender</label>
              <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </div>
            <div className="field">
              <label>Blood Group</label>
              <input placeholder="O+" value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })} />
            </div>
            <div className="field">
              <label>Allergies (comma separated)</label>
              <input placeholder="Peanuts, Dairy" value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} />
            </div>
            <div className="field">
              <label>Notes</label>
              <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-primary" type="submit">Add Child</button>
        </form>
      </div>

      <div className="card table-wrap">
        {children.length === 0 ? (
          <div className="empty-state">No child profiles yet. Add one above to get started.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>DOB</th>
                <th>Gender</th>
                <th>Blood Group</th>
                <th>Allergies</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {children.map((c) => (
                <tr key={c._id}>
                  <td><strong>{c.name}</strong></td>
                  <td>{new Date(c.dateOfBirth).toLocaleDateString()}</td>
                  <td>{c.gender}</td>
                  <td>{c.bloodGroup || '—'}</td>
                  <td>{c.allergies?.length ? c.allergies.join(', ') : 'None'}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c._id)}>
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
