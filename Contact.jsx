import { useEffect, useState } from 'react';
import { person, links, formEndpoint } from './config.js';
import { services } from './services.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const check = (v) => ({
  name: v.name.trim().length < 2 ? 'Enter your name.' : '',
  email: !EMAIL.test(v.email.trim()) ? 'Enter an email address like name@example.com.' : '',
  message: v.message.trim().length < 20 ? 'Write at least 20 characters so I know how to help.' : '',
});

export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', service: '', message: '', site: '' });
  const [err, setErr] = useState({}), [state, setState] = useState('idle');
  useEffect(() => { const f = (e) => setV((x) => ({ ...x, service: e.detail })); addEventListener('prefill', f); return () => removeEventListener('prefill', f); }, []);
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: '' }); };

  const submit = async (e) => {
    e.preventDefault();
    const eMap = check(v); setErr(eMap);
    const first = Object.keys(eMap).find((k) => eMap[k]);
    if (first) return document.getElementById(`f-${first}`)?.focus();
    if (v.site) return; // honeypot
    const subject = `Enquiry${v.service ? `: ${v.service}` : ''}`;
    const body = `${v.message.trim()}\n\nFrom: ${v.name.trim()} <${v.email.trim()}>`;
    if (formEndpoint) {
      setState('sending');
      try {
        const r = await fetch(formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: v.name, email: v.email, service: v.service, message: v.message }) });
        if (!r.ok) throw new Error();
        setState('sent'); setV({ name: '', email: '', service: '', message: '', site: '' });
      } catch { setState('failed'); }
    } else {
      location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setState('mail');
    }
  };

  return (
    <footer id="contact" className="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Have data that needs to say something?</h2>
          <p className="mail-line">Email <a className="mail" href={`mailto:${person.email}`}>{person.email}</a></p>
          <div className="cta">
            <a className="btn solid" href={links.resume} download="Saravanan_B_Resume.pdf">Download resume</a>
            {links.fiverr ? <a className="btn" href={links.fiverr} target="_blank" rel="noreferrer">Fiverr profile</a> : <span className="btn off" aria-disabled="true">Fiverr profile: link coming soon</span>}
          </div>
          <p className="elsewhere"><a href={person.github} target="_blank" rel="noreferrer">GitHub</a><a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><span>{person.location}</span></p>
        </div>
        <form onSubmit={submit} noValidate aria-label="Contact form">
          <div className="field-row"><label htmlFor="f-name">Name</label>
            <input id="f-name" autoComplete="name" value={v.name} onChange={set('name')} aria-invalid={!!err.name} aria-describedby="e-name" />
            <p id="e-name" className="err" role="alert">{err.name}</p></div>
          <div className="field-row"><label htmlFor="f-email">Email</label>
            <input id="f-email" type="email" autoComplete="email" value={v.email} onChange={set('email')} aria-invalid={!!err.email} aria-describedby="e-email" />
            <p id="e-email" className="err" role="alert">{err.email}</p></div>
          <div className="field-row"><label htmlFor="f-service">Service (optional)</label>
            <select id="f-service" value={v.service} onChange={set('service')}><option value="">Not sure yet</option>{services.map((s) => <option key={s.id}>{s.name}</option>)}</select></div>
          <div className="field-row"><label htmlFor="f-message">What do you need?</label>
            <textarea id="f-message" rows="5" value={v.message} onChange={set('message')} aria-invalid={!!err.message} aria-describedby="e-message" />
            <p id="e-message" className="err" role="alert">{err.message}</p></div>
          <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={v.site} onChange={set('site')} name="site" />
          <button className="btn solid" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send message'}</button>
          <p className="status-line" role="status">
            {state === 'mail' && 'Your email app should open with the message ready to send. If nothing opens, write to the address on the left.'}
            {state === 'sent' && 'Message sent. I will reply by email.'}
            {state === 'failed' && 'The message could not be sent. Check your connection and try again, or email the address on the left.'}
          </p>
        </form>
      </div>
      <div className="wrap"><small>© {new Date().getFullYear()} Saravanan TechLab</small></div>
    </footer>
  );
}
