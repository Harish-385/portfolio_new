import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Code2,
  ExternalLink,
  Mail,
  MessageSquare,
  Pencil,
  Send,
  Users,
  X
} from 'lucide-react';
import SlingButton from './SlingButton';
import TargetCursor from './TargetCursor';
import { playSuccess } from '../utils/audio';

const EMAIL = 'harish9123456@gmail.com';
const TOPICS = [
  { label: 'AI / ML Role', icon: Bot },
  { label: 'Project Idea', icon: Code2 },
  { label: 'Collaboration', icon: Users },
  { label: 'Just Saying Hi', icon: MessageSquare }
];

const channels = [
  {
    label: 'GitHub',
    detail: 'Code, experiments & side quests',
    href: 'https://github.com/Harish-385',
    kind: 'github'
  },
  {
    label: 'LinkedIn',
    detail: 'Work, ideas & good conversations',
    href: 'https://www.linkedin.com/in/harish385',
    kind: 'linkedin'
  },
  {
    label: 'Email',
    detail: EMAIL,
    href: `mailto:${EMAIL}?subject=Hey%20Harish`,
    kind: 'email'
  }
];

function ChannelIcon({ kind }) {
  if (kind === 'github') {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13.1 13.1 0 0 0-6.9 0C5.5 1.1 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.7V21" />
      </svg>
    );
  }
  if (kind === 'linkedin') {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return <Mail size={21} strokeWidth={1.8} aria-hidden="true" />;
}

export default function ContactSection() {
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const modalCardRef = useRef(null);
  const [senderEmail, setSenderEmail] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0].label);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('');
  const [sentToast, setSentToast] = useState(false);

  useEffect(() => {
    if (!sentToast) return;
    const timer = setTimeout(() => setSentToast(false), 4500);
    return () => clearTimeout(timer);
  }, [sentToast]);

  useEffect(() => {
    const handleOpenComposer = () => setEmailModalOpen(true);
    window.addEventListener('open-email-composer', handleOpenComposer);
    return () => window.removeEventListener('open-email-composer', handleOpenComposer);
  }, []);

  useEffect(() => {
    if (!emailModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setEmailModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [emailModalOpen]);

  const openChannel = (channel) => {
    if (channel.kind === 'email') {
      setEmailModalOpen(true);
      return;
    }
    window.open(channel.href, '_blank', 'noopener,noreferrer');
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(`[${selectedTopic}] Hey Harish`)}&body=${encodeURIComponent(
    senderEmail ? `Reply to: ${senderEmail}\n\n${message}` : message
  )}`;

  const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(`[${selectedTopic}] Hey Harish`)}&body=${encodeURIComponent(message)}`;

  const handleSubmitEmail = async (e) => {
    e.preventDefault();
    const cleanEmail = senderEmail.trim();
    const cleanMessage = message.trim();
    if (!cleanEmail || !cleanMessage) return;

    setStatus('sending');
    setErrorMsg('');
    try {
      const formData = new FormData();
      formData.append('email', cleanEmail);
      formData.append('_replyto', cleanEmail);
      formData.append('_subject', `[Portfolio · ${selectedTopic}] Message from ${cleanEmail}`);
      formData.append('topic', selectedTopic);
      formData.append('message', cleanMessage);
      formData.append('_captcha', 'false');
      formData.append('_template', 'table');

      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json'
        },
        body: formData
      });
      const data = await res.json().catch(() => ({}));
      const isSuccess = res.ok && (data.success === 'true' || data.success === true);

      if (isSuccess) {
        setStatus('sent');
        setSentToast(true);
        playSuccess();
        setSenderEmail('');
        setMessage('');
      } else {
        setStatus('error');
        const msgText = String(data.message || '');
        if (/activat/i.test(msgText)) {
          setErrorMsg(`One-time activation needed in ${EMAIL} inbox. Meanwhile, use "Mail App" or "Open in Gmail" below.`);
        } else {
          setErrorMsg('Direct relay could not deliver right now. Use "Mail App" or "Open in Gmail" below.');
        }
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network unavailable for direct relay. Use "Mail App" or "Open in Gmail" below.');
    }
  };

  return (
    <section id="contact" className="contact-minimal">
      <style>{`
        .contact-minimal {
          --contact-ink: #f5f3ef;
          --contact-muted: rgba(245,243,239,.56);
          --contact-line: rgba(245,243,239,.13);
          position: relative;
          overflow: hidden;
          padding: clamp(5rem, 10vw, 8.5rem) max(1.25rem, calc((100vw - 1180px) / 2));
          background: #08090b;
          color: var(--contact-ink);
        }
        .contact-minimal::before {
          content: '';
          position: absolute;
          width: min(60vw, 700px);
          aspect-ratio: 1;
          border-radius: 50%;
          top: -35%;
          right: -15%;
          background: radial-gradient(circle, rgba(255,201,0,.075), transparent 68%);
          pointer-events: none;
        }
        .contact-wrap { position: relative; z-index: 1; max-width: 1180px; margin: 0 auto; }
        .contact-kicker {
          display: flex; align-items: center; gap: .65rem;
          color: #ffc900; font: 700 .72rem/1 var(--font-mono);
          letter-spacing: .16em; text-transform: uppercase; margin-bottom: 2rem;
        }
        .contact-kicker::before { content: ''; width: 26px; height: 1px; background: currentColor; }
        .contact-main {
          display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(300px, .8fr);
          gap: clamp(3rem, 9vw, 9rem); align-items: end;
        }
        .contact-title {
          max-width: 720px; margin: 0; color: var(--contact-ink);
          font: 700 clamp(3.2rem, 8.5vw, 7.5rem)/.94 var(--font-display);
          letter-spacing: -.075em;
        }
        .contact-title em { color: #ffc900; font-style: normal; }
        .contact-lede { max-width: 420px; margin: 1.6rem 0 0; color: var(--contact-muted); font-size: 1rem; line-height: 1.75; }
        .contact-action {
          display: inline-flex; align-items: center; gap: .6rem; margin-top: 1.8rem;
          color: #ffc900; font-size: .95rem; font-weight: 700;
          background: none; border: none; padding: 0; cursor: pointer;
          transition: color .18s, transform .18s;
        }
        .contact-action:hover { color: #ffe071; transform: translateX(2px); }
        .contact-list { border-top: 1px solid var(--contact-line); }
        .contact-row {
          display: grid; grid-template-columns: 54px 1fr; gap: 1rem; align-items: center;
          padding: 1.15rem 0; border-bottom: 1px solid var(--contact-line); color: inherit;
        }
        .contact-row-trigger {
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
          width: 100%; background: none; border: none; padding: 0; color: inherit;
          text-align: left; cursor: pointer; min-width: 0;
        }
        .contact-row-copy { min-width: 0; }
        .contact-row-title { display: block; font: 700 1rem/1.3 var(--font-display); }
        .contact-row-detail { display: block; overflow: hidden; margin-top: .25rem; color: var(--contact-muted); font-size: .76rem; text-overflow: ellipsis; white-space: nowrap; }
        .contact-row-arrow { color: rgba(245,243,239,.4); transition: color .2s, transform .2s; flex-shrink: 0; }
        .contact-row:hover .contact-row-arrow { color: #ffc900; transform: translate(2px,-2px); }
        .contact-minimal .sling-button { flex: 0 0 54px; }

        /* ── Quick Note Modal (Horizontal Split-Pane Architectural Card) ── */
        .email-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1200;
          background: rgba(5, 6, 8, 0.84);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.2rem;
          animation: emailFadeIn 0.18s ease-out;
        }
        @keyframes emailFadeIn {
          from { opacity: 0; transform: translateY(6px) scale(0.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .email-modal-card {
          width: min(1240px, 95vw);
          min-height: min(560px, 82vh);
          background: #08090B;
          border: 1px solid rgba(245, 243, 239, 0.25);
          border-radius: 18px;
          color: #F5F3EF;
          box-shadow: 0 32px 90px rgba(0, 0, 0, 0.94);
          position: relative;
          overflow: hidden;
          display: grid;
          grid-template-columns: 0.88fr 1.42fr;
        }

        /* Top-Right Close ([X]) */
        .email-close-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 5;
          width: 30px;
          height: 30px;
          border-radius: 7px;
          border: 1px solid rgba(245, 243, 239, 0.45);
          background: rgba(8, 9, 11, 0.85);
          color: #F5F3EF;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: border-color 0.16s, color 0.16s, background 0.16s;
        }
        .email-close-btn:hover {
          border-color: #FFC900;
          color: #FFC900;
          background: rgba(255, 201, 0, 0.08);
        }

        /* Left Column: Topographic Contours + Golden Corner Brackets */
        .email-left-pane {
          position: relative;
          padding: 3rem 2rem 2.4rem 2.8rem;
          border-right: 1px solid rgba(245, 243, 239, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .email-topo-svg {
          position: absolute;
          left: -10px;
          bottom: -12px;
          width: 190px;
          height: 300px;
          pointer-events: none;
          opacity: 0.32;
        }
        .email-left-frame {
          position: relative;
          z-index: 2;
          padding: 1.55rem 1.45rem;
          width: 100%;
        }
        .email-corner-tl {
          position: absolute;
          top: 0;
          left: 0;
          width: 24px;
          height: 24px;
          border-top: 3px solid #FFC900;
          border-left: 3px solid #FFC900;
          pointer-events: none;
        }
        .email-corner-br {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 24px;
          height: 24px;
          border-bottom: 3px solid #FFC900;
          border-right: 3px solid #FFC900;
          pointer-events: none;
        }
        .email-modal-eyebrow {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: #FFC900;
          text-transform: uppercase;
          margin-bottom: 0.65rem;
        }
        .email-modal-title {
          margin: 0 0 0.85rem 0;
          font-family: 'Outfit', sans-serif;
          font-size: clamp(1.85rem, 2.8vw, 2.25rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          color: #F5F3EF;
          line-height: 1.05;
        }
        .email-modal-title span {
          color: #FFC900;
        }
        .email-left-desc {
          margin: 0;
          font-family: 'Outfit', sans-serif;
          font-size: 0.88rem;
          line-height: 1.55;
          color: rgba(245, 243, 239, 0.65);
        }

        /* Right Column: Topic Chips + Icon Inputs + Actions */
        .email-right-pane {
          padding: 2.6rem 3rem 2.4rem 2.8rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .email-label {
          font-family: 'Outfit', sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          color: #F5F3EF;
          margin-bottom: 0.55rem;
          display: block;
        }
        .email-topics {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }
        .email-topic-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.34rem;
          padding: 0.38rem 0.68rem;
          border-radius: 9999px;
          border: 1px solid rgba(245, 243, 239, 0.28);
          background: transparent;
          color: rgba(245, 243, 239, 0.85);
          font-family: 'Outfit', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
          transition: border-color 160ms cubic-bezier(0.23, 1, 0.32, 1), color 160ms cubic-bezier(0.23, 1, 0.32, 1), background-color 160ms cubic-bezier(0.23, 1, 0.32, 1), transform 140ms cubic-bezier(0.23, 1, 0.32, 1);
        }
        .email-topic-chip:active {
          transform: scale(0.97);
        }
        .email-topic-chip:hover {
          border-color: rgba(255, 201, 0, 0.65);
          color: #FFC900;
        }
        .email-topic-chip.active {
          background: #FFC900;
          color: #08090B;
          border-color: #FFC900;
          font-weight: 800;
        }

        .email-form {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .email-input-wrap, .email-textarea-wrap {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(245, 243, 239, 0.25);
          border-radius: 9px;
          padding: 0.68rem 0.9rem;
          transition: border-color 0.18s, background 0.18s;
        }
        .email-textarea-wrap {
          align-items: flex-start;
          padding-top: 0.75rem;
        }
        .email-input-wrap:focus-within, .email-textarea-wrap:focus-within {
          border-color: #FFC900;
          background: rgba(255, 255, 255, 0.035);
        }
        .email-field-icon {
          color: rgba(245, 243, 239, 0.65);
          flex-shrink: 0;
        }
        .email-input, .email-textarea {
          width: 100%;
          background: transparent;
          border: none;
          color: #F5F3EF;
          font-family: 'Outfit', sans-serif;
          font-size: 0.86rem;
          outline: none;
          padding: 0;
        }
        .email-input::placeholder, .email-textarea::placeholder {
          color: rgba(245, 243, 239, 0.45);
        }
        .email-textarea {
          min-height: 155px;
          resize: none;
          line-height: 1.5;
        }

        /* Bottom Action Bar */
        .email-modal-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          margin-top: 0.25rem;
        }
        .email-send-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.48rem;
          padding: 0.72rem 1.45rem;
          border-radius: 9999px;
          background: #FFC900;
          color: #08090B;
          border: none;
          font-family: 'Outfit', sans-serif;
          font-size: 0.88rem;
          font-weight: 800;
          cursor: pointer;
          transition: transform 0.16s, box-shadow 0.16s;
        }
        .email-send-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(255, 201, 0, 0.35);
        }
        .email-send-btn:disabled {
          opacity: 0.6;
          cursor: default;
        }
        .email-alt-link {
          display: inline-flex;
          align-items: center;
          gap: 0.38rem;
          color: #F5F3EF;
          font-family: 'Outfit', sans-serif;
          font-size: 0.84rem;
          font-weight: 700;
          text-decoration: none;
          transition: color 0.16s;
        }
        .email-alt-link:hover {
          color: #FFC900;
        }

        .email-status-box {
          padding: 1rem 1.1rem;
          border-radius: 10px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #34d399;
          font-size: 0.86rem;
          line-height: 1.55;
        }
        .email-error-box {
          padding: 0.65rem 0.85rem;
          border-radius: 9px;
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #fca5a5;
          font-size: 0.78rem;
          line-height: 1.45;
        }
        .email-alt-actions {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }
        @keyframes emailToastIn {
          from { opacity: 0; transform: translate(-50%, -10px) scale(0.97); }
          to { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }
        .email-sent-toast {
          position: fixed;
          top: 5.25rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 100001;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.8rem 1.15rem;
          border-radius: 14px;
          background: #0C0E14;
          border: 1px solid rgba(255, 201, 0, 0.55);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.85);
          color: #F5F3EF;
          font-family: 'Outfit', sans-serif;
          animation: emailToastIn 200ms cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .email-sent-toast { animation: none; }
        }

        @media (max-width: 760px) {
          .contact-main { grid-template-columns: 1fr; gap: 3rem; }
          .contact-title { font-size: clamp(3.3rem, 14vw, 6rem); }
          .email-modal-card { grid-template-columns: 1fr; }
          .email-left-pane {
            border-right: none;
            border-bottom: 1px solid rgba(245, 243, 239, 0.12);
            padding: 2.5rem 1.5rem 1.5rem;
          }
          .email-right-pane { padding: 1.4rem 1.5rem 1.6rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .contact-row-arrow { transition: none; }
        }
      `}</style>

      <div className="contact-wrap">
        <div className="contact-kicker">The next good thing starts here</div>
        <div className="contact-main">
          <div>
            <h2 className="contact-title">Got a good<br />idea? <em>Let’s talk.</em></h2>
            <p className="contact-lede">
              Open to AI, machine learning and full-stack roles — and thoughtful collaborations. Skip the clutter, just say hi.
            </p>
            <button
              type="button"
              className="contact-action"
              onClick={() => setEmailModalOpen(true)}
            >
              Start a conversation <ArrowDownRight size={17} />
            </button>
          </div>

          <div className="contact-list" aria-label="Contact links">
            {channels.map((channel) => (
              <div className="contact-row" key={channel.kind}>
                <SlingButton
                  size={46}
                  maxPull={105}
                  armAt={34}
                  particles={9}
                  padColor={channel.kind === 'email' ? '#ffc900' : '#f5f3ef'}
                  iconColor="#08090b"
                  accentColor="#ffc900"
                  wellColor="#17191f"
                  bandColor="#ffc900"
                  ariaLabel={`Open ${channel.label}`}
                  onSend={() => openChannel(channel)}
                >
                  <ChannelIcon kind={channel.kind} />
                </SlingButton>
                <button
                  type="button"
                  className="contact-row-trigger"
                  onClick={() => openChannel(channel)}
                >
                  <div className="contact-row-copy">
                    <span className="contact-row-title">{channel.label}</span>
                    <span className="contact-row-detail">{channel.detail}</span>
                  </div>
                  <ArrowUpRight className="contact-row-arrow" size={18} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Note Modal (Horizontal Split-Pane Card + TargetCursor) */}
      {emailModalOpen && (
        <div
          className="email-modal-backdrop"
          onClick={() => setEmailModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-modal-heading"
        >
          <TargetCursor
            container={modalCardRef}
            spinDuration={2}
            hideDefaultCursor
            parallaxOn
            cursorColor="#F5F3EF"
            cursorColorOnTarget="#FFC900"
            blendMode="normal"
          />
          <div ref={modalCardRef} className="email-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="email-close-btn cursor-target"
              data-cursor-label="Close"
              onClick={() => setEmailModalOpen(false)}
              aria-label="Close email dialog"
            >
              <X size={15} />
            </button>

            {/* Left Column: Editorial Brand Panel */}
            <div className="email-left-pane">
              <svg className="email-topo-svg" viewBox="0 0 200 320" fill="none" aria-hidden="true">
                <path d="M-20 40 C 30 65, 55 110, 20 155 C -10 195, 50 220, 85 260 C 110 290, 95 315, 70 330" stroke="#F5F3EF" strokeWidth="1" />
                <path d="M-20 65 C 20 85, 40 120, 10 158 C -15 190, 38 218, 68 258 C 88 286, 75 312, 52 330" stroke="#F5F3EF" strokeWidth="1" />
                <path d="M-20 90 C 10 108, 25 135, 2 162 C -20 188, 25 215, 50 255 C 65 280, 55 308, 35 330" stroke="#F5F3EF" strokeWidth="1" />
                <path d="M-15 118 C 5 130, 12 148, -5 168 C -20 185, 14 212, 32 252 C 44 276, 36 304, 18 330" stroke="#F5F3EF" strokeWidth="1" />
                <path d="M-10 195 C 22 205, 92 225, 118 265 C 138 295, 122 315, 102 330" stroke="#F5F3EF" strokeWidth="1" />
                <path d="M-10 225 C 20 232, 68 248, 95 282 C 108 300, 98 318, 84 330" stroke="#F5F3EF" strokeWidth="1" />
              </svg>

              <div className="email-left-frame">
                <span className="email-corner-tl" aria-hidden="true" />
                <span className="email-corner-br" aria-hidden="true" />
                <div className="email-modal-eyebrow">DIRECT MESSAGE</div>
                <h3 id="email-modal-heading" className="email-modal-title">
                  Drop a<br />
                  quick note<span>.</span>
                </h3>
                <p className="email-left-desc">
                  Open for opportunities, collaborations and impactful ideas.
                </p>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="email-right-pane">
              {status === 'sent' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                  <div className="email-status-box">
                    Note delivered to <strong>{EMAIL}</strong>. Harish will reply shortly.
                  </div>
                  <div>
                    <button
                      type="button"
                      className="email-send-btn"
                      onClick={() => {
                        setStatus('idle');
                        setEmailModalOpen(false);
                      }}
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form className="email-form" onSubmit={handleSubmitEmail}>
                  <div>
                    <span className="email-label">Topic</span>
                    <div className="email-topics">
                      {TOPICS.map(({ label, icon: Icon }) => (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setSelectedTopic(label)}
                          className={`email-topic-chip cursor-target${selectedTopic === label ? ' active' : ''}`}
                          data-cursor-label="Select"
                        >
                          <Icon size={13} />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="email-input-wrap cursor-target" data-cursor-label="Email">
                    <Mail size={16} className="email-field-icon" aria-hidden="true" />
                    <input
                      id="quick-note-email"
                      type="email"
                      required
                      className="email-input"
                      placeholder="your@email.com"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                    />
                  </div>

                  <div className="email-textarea-wrap cursor-target" data-cursor-label="Message">
                    <Pencil size={15} className="email-field-icon" aria-hidden="true" />
                    <textarea
                      id="quick-note-message"
                      required
                      className="email-textarea"
                      placeholder="Hey Harish, let's connect about..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {status === 'error' && <div className="email-error-box">{errorMsg}</div>}

                  <div className="email-modal-footer">
                    <button
                      type="submit"
                      className="email-send-btn cursor-target"
                      data-cursor-label="Send"
                      disabled={status === 'sending'}
                    >
                      <Send size={15} />
                      <span>{status === 'sending' ? 'Sending...' : 'Send Note'}</span>
                    </button>

                    <div className="email-alt-actions">
                      <a
                        href={mailtoUrl}
                        className="email-alt-link cursor-target"
                        data-cursor-label="Mail"
                      >
                        <Mail size={14} />
                        <span>Mail App</span>
                      </a>

                      <a
                        href={gmailUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="email-alt-link cursor-target"
                        data-cursor-label="Gmail"
                      >
                        <span>Open in Gmail</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {sentToast &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="email-sent-toast" role="status" aria-live="polite">
            <CheckCircle2 size={18} color="#FFC900" aria-hidden="true" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#F5F3EF' }}>
                Message sent!
              </span>
              <span style={{ fontSize: '0.75rem', color: 'rgba(245, 243, 239, 0.7)' }}>
                Delivered to {EMAIL}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSentToast(false)}
              aria-label="Dismiss notification"
              style={{
                marginLeft: '0.4rem',
                background: 'transparent',
                border: 'none',
                color: 'rgba(245, 243, 239, 0.6)',
                cursor: 'pointer',
                display: 'flex',
                padding: '2px'
              }}
            >
              <X size={14} />
            </button>
          </div>,
          document.body
        )}
    </section>
  );
}
