import React, { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Circle, Sparkles } from 'lucide-react';

const STORAGE_KEY = 'childa_completed_lessons';

const lessons = [
  {
    id: 'lesson-rights',
    category: 'Rights',
    title: 'What Are Child Rights?',
    duration: '3 min',
    accent: '#0284c7',
    bg: '#e0f2fe',
    summary: 'Every child under 18 has basic rights that protect their safety, education, health, and voice.',
    example: 'Example: Going to school safely, drinking clean water, and being listened to at home.',
    art: (
      <svg viewBox="0 0 80 48" fill="none" className="lm-art" aria-hidden="true">
        <circle cx="40" cy="24" r="18" fill="#0284c7" opacity="0.2" />
        <path d="M40 11l12 5v9c0 8-5 13-12 16-7-3-12-8-12-16v-9l12-5z" fill="#0284c7" />
        <path d="M35 24l3.5 3.5 7-7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'lesson-safe-touch',
    category: 'Safety',
    title: 'Safe Touch & Speaking Up',
    duration: '4 min',
    accent: '#4f46e5',
    bg: '#e0e7ff',
    summary: 'Your body belongs to you. If any touch or secret feels uncomfortable, you can say NO and tell a trusted adult.',
    example: 'Example: Tell a parent, teacher, or call Childline 1098 if anyone makes you feel unsafe.',
    art: (
      <svg viewBox="0 0 80 48" fill="none" className="lm-art" aria-hidden="true">
        <rect x="16" y="10" width="48" height="28" rx="10" fill="#4f46e5" opacity="0.18" />
        <circle cx="40" cy="24" r="9" fill="#4f46e5" />
        <path d="M36 24h8M40 20v8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'lesson-health',
    category: 'Health',
    title: 'Healthy Habits & Vaccines',
    duration: '3 min',
    accent: '#0d9488',
    bg: '#ccfbf1',
    summary: 'Washing hands, eating balanced meals, sleeping well, and getting vaccines help your body stay strong.',
    example: 'Example: Eating fruits and vegetables every day and keeping up with pediatric checkups.',
    art: (
      <svg viewBox="0 0 80 48" fill="none" className="lm-art" aria-hidden="true">
        <path d="M40 37S24 28 24 18a9 9 0 0 1 16-5 9 9 0 0 1 16 5c0 10-16 19-16 19z" fill="#0d9488" />
        <path d="M30 22h6l3-5 4 10 3-5h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'lesson-laws',
    category: 'Laws',
    title: 'How Laws Protect Children',
    duration: '4 min',
    accent: '#d97706',
    bg: '#fef3c7',
    summary: 'Indian laws like POCSO (2012), RTE (2009), and the Juvenile Justice Act (2015) protect every child.',
    example: 'Example: RTE ensures free school for children aged 6–14, and bans physical punishment.',
    art: (
      <svg viewBox="0 0 80 48" fill="none" className="lm-art" aria-hidden="true">
        <path d="M40 10v28M24 38h32M22 18h36" stroke="#d97706" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="24" cy="24" r="5" fill="#fbbf24" />
        <circle cx="56" cy="24" r="5" fill="#fbbf24" />
      </svg>
    ),
  },
];

const categories = ['All', 'Rights', 'Safety', 'Health', 'Laws'];

export default function LearningModuleSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
  }, [completedIds]);

  const toggleLesson = (id) => {
    setCompletedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const visible =
    selectedCategory === 'All'
      ? lessons
      : lessons.filter((l) => l.category === selectedCategory);

  const progress = Math.round((completedIds.length / lessons.length) * 100);

  return (
    <section id="learn-more" className="hp-section">
      <div className="hp-container">
        <div className="hp-section-head">
          <span className="hp-badge">
            <Sparkles size={14} /> Interactive Learning Module
          </span>
          <h2>Learn &amp; Track Your Progress</h2>
          <p>Short, illustrated lessons on child rights, safety, health, and Indian laws.</p>
        </div>

        <div className="card lm-progress-card">
          <div className="lm-progress-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
              <BookOpen size={18} style={{ color: 'var(--primary-dark)' }} />
              <span>
                {completedIds.length} of {lessons.length} lessons completed ({progress}%)
              </span>
            </div>
            <div className="lm-filters">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="lm-bar-track" aria-label={`Learning progress ${progress}%`}>
            <div className="lm-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="lm-grid">
          {visible.map((lesson) => {
            const done = completedIds.includes(lesson.id);
            return (
              <article
                key={lesson.id}
                className="card lm-card"
                style={{ borderTop: `4px solid ${lesson.accent}` }}
              >
                <div className="lm-art-wrap" style={{ background: lesson.bg }}>
                  {lesson.art}
                </div>
                <div className="lm-meta">
                  <span className="badge" style={{ background: lesson.bg, color: lesson.accent }}>
                    {lesson.category}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{lesson.duration}</span>
                </div>
                <h3>{lesson.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>{lesson.summary}</p>
                <p className="lm-example">{lesson.example}</p>
                <button
                  type="button"
                  className={`btn btn-sm ${done ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ width: 'fit-content', marginTop: 'auto' }}
                  onClick={() => toggleLesson(lesson.id)}
                >
                  {done ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                  <span>{done ? 'Completed' : 'Mark Complete'}</span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
