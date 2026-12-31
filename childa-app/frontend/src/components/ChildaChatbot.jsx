import React, { useState } from 'react';
import { Bot, MessageCircle, PhoneCall, Send, ShieldAlert, X } from 'lucide-react';

const quickPrompts = [
  'What are child rights?',
  'Explain POCSO Act',
  'What is RTE Act?',
  'I feel unsafe / need help',
];

function getReply(input) {
  const q = input.toLowerCase();

  if (
    q.includes('unsafe') ||
    q.includes('danger') ||
    q.includes('hurt') ||
    q.includes('abuse') ||
    q.includes('bully') ||
    q.includes('help') ||
    q.includes('1098') ||
    q.includes('scared')
  ) {
    return {
      urgent: true,
      text:
        'Your safety comes first. Move to a safe place and tell a trusted adult right away — such as a parent, teacher, school counselor, or relative. You can also call Childline 1098 (free, 24/7 in India) or Emergency 112.',
    };
  }

  if (q.includes('pocso')) {
    return {
      text:
        'The POCSO Act, 2012 (Protection of Children from Sexual Offences Act) protects all children under 18 from sexual abuse and exploitation. It uses child-friendly police and court procedures and requires mandatory reporting.',
    };
  }

  if (q.includes('rte') || q.includes('education') || q.includes('school')) {
    return {
      text:
        'The Right to Education (RTE) Act, 2009 guarantees free and compulsory elementary education for every child in India aged 6 to 14. It also bans physical punishment and mental harassment in schools.',
    };
  }

  if (q.includes('juvenile') || q.includes('jj') || q.includes('cwc')) {
    return {
      text:
        'The Juvenile Justice Act, 2015 focuses on care, protection, and rehabilitation of children. It sets up Child Welfare Committees (CWC) for vulnerable children and Juvenile Justice Boards (JJB).',
    };
  }

  if (q.includes('right') || q.includes('uncrc') || q.includes('health') || q.includes('participation')) {
    return {
      text:
        'Every child under 18 has four core groups of rights under the UNCRC: Education (Articles 28–29), Health (Article 24), Protection (Article 19), and Participation — the right to be heard (Article 12).',
    };
  }

  return {
    text:
      'I can help with questions about Child Rights (Education, Health, Protection, Participation) and Indian laws (POCSO Act, RTE Act, Juvenile Justice Act). If you or someone you know is in danger, please tell a trusted adult or call Childline 1098.',
  };
}

export default function ChildaChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Hi! I am CHILDA Assistant. Ask me about child rights, Indian laws (POCSO, RTE, JJ Act), or how to stay safe.',
      urgent: false,
    },
  ]);

  const sendMessage = (textToSend) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed) return;
    const reply = getReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      { from: 'bot', text: reply.text, urgent: Boolean(reply.urgent) },
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="cb-root">
      {open && (
        <div className="card cb-window" role="dialog" aria-label="CHILDA Educational Assistant">
          <div className="cb-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bot size={20} />
              <div>
                <strong>CHILDA Assistant</strong>
                <span>Child Rights &amp; Safety Helper</span>
              </div>
            </div>
            <button type="button" className="cb-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </div>

          <div className="cb-messages">
            {messages.map((m, idx) => (
              <div key={idx} className={`cb-msg ${m.from === 'user' ? 'user' : 'bot'} ${m.urgent ? 'urgent' : ''}`}>
                {m.urgent && (
                  <div className="cb-urgent-tag">
                    <ShieldAlert size={14} />
                    <span>Urgent Safety Guidance</span>
                  </div>
                )}
                <p>{m.text}</p>
                {m.urgent && (
                  <a href="tel:1098" className="btn btn-primary btn-sm" style={{ marginTop: '0.5rem', width: 'fit-content' }}>
                    <PhoneCall size={13} />
                    <span>Call Childline 1098</span>
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="cb-quick">
            {quickPrompts.map((p) => (
              <button key={p} type="button" className="sr-chip" onClick={() => sendMessage(p)}>
                {p}
              </button>
            ))}
          </div>

          <form className="cb-form" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about child rights or laws..."
              aria-label="Ask CHILDA Assistant"
            />
            <button type="submit" className="btn btn-primary btn-sm" aria-label="Send message">
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="btn btn-primary cb-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open CHILDA Assistant"
      >
        <MessageCircle size={20} />
        <span>Ask CHILDA</span>
      </button>
    </div>
  );
}
