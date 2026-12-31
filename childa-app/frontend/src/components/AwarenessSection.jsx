import React, { useState } from 'react';
import { AlertTriangle, HeartHandshake, PhoneCall, ShieldAlert, ShieldCheck, Users } from 'lucide-react';

const topics = [
  {
    id: 'bullying',
    title: 'Bullying',
    icon: AlertTriangle,
    accent: '#d97706',
    bg: '#fef3c7',
    summary:
      'Bullying happens when someone hurts, teases, threatens, or leaves a child out on purpose — in person or online — again and again.',
    warningSigns: [
      'Unexplained bruises, lost items, or damaged school things',
      'Suddenly not wanting to go to school or avoiding certain places',
      'Feeling sad, quiet, worried, or having trouble sleeping',
    ],
    guidance: [
      'Stay calm and move to a safe place near friends or adults.',
      'Do not blame yourself — bullying is never your fault.',
      'Save messages or screenshots if bullying happens online.',
    ],
    trustedAdults: [
      'Tell a parent, guardian, teacher, or school counselor what happened.',
      'You can say: "Someone has been hurting me and I need help to stay safe."',
      'If it feels hard to speak, write a short note to an adult you trust.',
    ],
  },
  {
    id: 'child-labour',
    title: 'Child Labour',
    icon: ShieldAlert,
    accent: '#dc2626',
    bg: '#fee2e2',
    summary:
      'Child labour is work that harms a child’s health, safety, or stops them from going to school and enjoying childhood.',
    warningSigns: [
      'Missing school often or falling asleep in class from exhaustion',
      'Working long hours in shops, farms, factories, or on the streets',
      'Injuries, poor nutrition, or appearing scared of an employer',
    ],
    guidance: [
      'Every child belongs in school and deserves time to rest and play.',
      'Never stay silent if a child is being forced to do unsafe work.',
      'Report suspected child labour safely to local authorities or Childline.',
    ],
    trustedAdults: [
      'Inform a teacher, headmaster, neighbor, or community welfare worker.',
      'Call Childline 1098 (India) for free, confidential help 24/7.',
      'Share only the facts you know safely — you do not have to confront anyone alone.',
    ],
  },
  {
    id: 'abuse',
    title: 'Abuse',
    icon: ShieldCheck,
    accent: '#4f46e5',
    bg: '#e0e7ff',
    summary:
      'Abuse is when someone hurts a child’s body, feelings, or makes them feel unsafe, scared, or forced to keep bad secrets.',
    warningSigns: [
      'Fear of being around a certain person or place',
      'Sudden changes in mood, behavior, eating, or sleeping',
      'Unexplained injuries or seeming withdrawn and anxious',
    ],
    guidance: [
      'Your body belongs to you. You can say "NO" if something feels wrong.',
      'Never keep a secret that makes you feel scared, hurt, or uncomfortable.',
      'If the first adult does not listen, keep telling another trusted adult.',
    ],
    trustedAdults: [
      'Go to a parent, school counselor, doctor, relative, or police officer.',
      'Start simply: "Something happened that makes me feel unsafe. Can you help me?"',
      'You can also call Childline 1098 anytime for immediate support.',
    ],
  },
  {
    id: 'discrimination',
    title: 'Discrimination',
    icon: Users,
    accent: '#0284c7',
    bg: '#e0f2fe',
    summary:
      'Discrimination is treating a child unfairly because of their gender, religion, caste, skin color, language, background, or disability.',
    warningSigns: [
      'Being left out of games, groups, or classroom activities repeatedly',
      'Name-calling, mocking, or unfair rules aimed at one child',
      'Feeling ashamed of one’s family, language, or identity',
    ],
    guidance: [
      'Every child is equal and deserves kindness and respect.',
      'Stand up for classmates kindly and include everyone in play.',
      'Celebrate differences — they make communities stronger.',
    ],
    trustedAdults: [
      'Speak with a teacher, principal, parent, or school support club.',
      'Explain clearly who was treated unfairly and when it happened.',
      'Ask how the school or family can help make the space welcoming again.',
    ],
  },
];

export default function AwarenessSection() {
  const [selected, setSelected] = useState(topics[0]);
  const Icon = selected.icon;

  return (
    <section id="about" className="hp-section">
      <div className="hp-container">
        <div className="hp-section-head">
          <h2>Awareness &amp; Safety Guide</h2>
          <p>
            Learn to recognize harmful situations, stay safe, and know how to reach a trusted adult.
          </p>
        </div>

        <div className="aw-tabs" role="tablist" aria-label="Awareness topics">
          {topics.map((topic) => {
            const TabIcon = topic.icon;
            const isActive = topic.id === selected.id;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`btn aw-tab ${isActive ? 'active' : ''}`}
                style={
                  isActive
                    ? { background: topic.bg, color: topic.accent, borderColor: topic.accent }
                    : undefined
                }
                onClick={() => setSelected(topic)}
              >
                <TabIcon size={16} />
                <span>{topic.title}</span>
              </button>
            );
          })}
        </div>

        <div className="card aw-panel" style={{ borderTop: `4px solid ${selected.accent}` }}>
          <div className="aw-head">
            <div className="hp-card-icon" style={{ background: selected.bg, color: selected.accent, marginBottom: 0 }}>
              <Icon size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.2rem' }}>{selected.title}</h3>
              <p style={{ color: 'var(--muted)' }}>{selected.summary}</p>
            </div>
          </div>

          <div className="aw-grid">
            <div className="aw-box">
              <h4 style={{ color: selected.accent }}>Warning Signs</h4>
              <ul>
                {selected.warningSigns.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="aw-box">
              <h4 style={{ color: selected.accent }}>Safe Guidance</h4>
              <ul>
                {selected.guidance.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="aw-box">
              <h4 style={{ color: selected.accent }}>
                <HeartHandshake size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Approaching Trusted Adults
              </h4>
              <ul>
                {selected.trustedAdults.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="aw-footer">
            <span>Need safe, confidential help right now?</span>
            <a href="tel:1098" className="btn btn-primary btn-sm">
              <PhoneCall size={14} />
              <span>Call Childline 1098</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
