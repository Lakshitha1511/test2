import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import api from '../api';

const initial = { name: '', email: '', subject: '', message: '' };

export default function ContactFormSection() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email.';
    if (form.subject.trim().length < 3) next.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });
    if (!validate()) return;
    setBusy(true);
    try {
      const res = await api.post('/contact', form);
      setStatus({ type: 'success', text: res.data?.message || 'Thank you! Your message has been sent.' });
      setForm(initial);
      setErrors({});
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Could not send message. Please check if the backend is running.',
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="contact" className="hp-section">
      <div className="hp-container">
        <div className="hp-section-head">
          <h2>Contact Us</h2>
          <p>Have questions or feedback about CHILDA? Send us a message.</p>
        </div>

        <div className="card" style={{ maxWidth: 700, margin: '0 auto' }}>
          {status.type === 'success' && (
            <div className="cf-success">
              <CheckCircle2 size={18} />
              <span>{status.text}</span>
            </div>
          )}
          {status.type === 'error' && <div className="error-box">{status.text}</div>}

          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div className="form-grid" style={{ marginBottom: 0 }}>
              <div className="field">
                <label htmlFor="cf-name">Name</label>
                <input
                  id="cf-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="field">
                <label htmlFor="cf-email">Email</label>
                <input
                  id="cf-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="cf-subject">Subject</label>
              <input
                id="cf-subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="How can we help?"
              />
              {errors.subject && <span className="field-error">{errors.subject}</span>}
            </div>

            <div className="field">
              <label htmlFor="cf-message">Message</label>
              <textarea
                id="cf-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message here..."
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <button className="btn btn-primary" type="submit" disabled={busy} style={{ width: 'fit-content' }}>
              <Send size={15} />
              <span>{busy ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
