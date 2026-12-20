import { Icon } from './art.jsx';
import { services } from './services.js';
import { links } from './config.js';

export default function Services() {
  const enquire = (name) => { window.dispatchEvent(new CustomEvent('prefill', { detail: name })); location.hash = '#/contact'; };
  return (
    <section id="services" className="services">
      <div className="wrap">
        <header className="head"><h2>How I can help your business</h2><p>Five focused services in Python and data. Each one is small enough to start with a sample of your data.</p></header>
        <ul className="svc">
          {services.map((s) => (
            <li key={s.id}>
              <div className="svc-main"><Icon name={s.icon} /><div><h3>{s.name}</h3><p>{s.text}</p></div></div>
              <div><h4>Deliverables</h4><ul>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul></div>
              <div><h4>Technology</h4><ul className="stack small">{s.tech.map((t) => <li key={t}>{t}</li>)}</ul></div>
              <div className="svc-cta">
                <button className="btn" onClick={() => enquire(s.name)}>Enquire about this</button>
                {links.fiverr ? <a className="link" href={links.fiverr} target="_blank" rel="noreferrer">Ask on Fiverr</a> : <span className="soon">Fiverr link coming soon</span>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
