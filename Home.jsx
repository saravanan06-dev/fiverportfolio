import { useState } from 'react';
import Field from './Field.jsx';
import { Icon } from './art.jsx';
import Services from './Services.jsx';
import { ProjectCover, Status } from './ProjectCover.jsx';
import { projects } from './projects.js';
import { person, links } from './config.js';
import { journey, interests, certifications, skills, levels } from './content.js';
import portrait from './assets/portrait.webp';

function Work() {
  const [on, setOn] = useState(0);
  const p = projects[on];
  return (
    <section id="work" className="work wrap">
      <header className="head"><h2>Selected work</h2><p>Five projects across finance, clinical documentation, healthcare hardware and IoT. Each one is labelled with how far it has actually got.</p></header>
      <div className="index">
        <ul>{projects.map((q, i) => (
          <li key={q.slug} style={{ '--accent': q.accent }}>
            <a href={`#/work/${q.slug}`} className={i === on ? 'active' : ''} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <span className="thumb"><ProjectCover p={q} /></span>
              <h3>{q.name}</h3>
              <span className="meta"><span>{q.field}</span><Status p={q} /></span>
            </a>
          </li>
        ))}</ul>
        <a className="preview" href={`#/work/${p.slug}`} tabIndex={-1} aria-hidden="true"
          onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - .5) * -5}deg`); e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 6}deg`); }}
          onPointerLeave={(e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); }}>
          <div className="screen" key={p.slug} style={{ '--accent': p.accent, viewTransitionName: 'cover' }}><ProjectCover p={p} /></div>
          <p>{p.line}</p>
        </a>
      </div>
    </section>
  );
}

export default function Home({ go }) {
  return (<>
    <section id="top" className="hero wrap">
      <div className="hero-copy">
        <p className="who">{person.name}<span>AI and Data Science, Saravanan TechLab</span></p>
        <h1><span>Engineering Intelligence.</span> <span>Transforming Data into Decisions.</span></h1>
        <p className="lede">I build machine learning and analytics work in Python, from cleaning raw data to showing what it means.</p>
        <div className="cta">
          <a className="btn solid" href="#/work" onClick={go('work')}>See the work</a>
          <a className="btn" href="#/contact" onClick={go('contact')}>Get in touch</a>
          <a className="btn" href={links.resume} download="Saravanan_B_Resume.pdf">Download resume</a>
        </div>
      </div>
      <div className="hero-art">
        <Field />
        <figure className="code" aria-label="Illustrative Python snippet">
          <pre><code><b>df</b>["rsi"] = rsi(df.close, 14){'\n'}<b>model</b>.fit(X_train, y_train){'\n'}<b>signal</b> = decide(model.predict(X))</code></pre>
          <figcaption>Illustrative code</figcaption>
        </figure>
      </div>
    </section>

    <section id="about" className="about wrap">
      <h2 className="pull">Curious about the step between a dataset and a decision.</h2>
      <figure className="portrait"><img src={portrait} alt="Portrait of B. Saravanan" /><figcaption>{person.name}, {person.location}</figcaption></figure>
      <div className="story">
        <p className="drop">I am Saravanan, a B.Tech student in Artificial Intelligence and Data Science, due to finish in 2027. My grounding is in programming, data structures and software development, with Python at the centre.</p>
        <p>I have worked through machine learning and deep learning workflows in an internship and in my own projects: preparing data, training models, measuring how wrong they are and improving them.</p>
        <p>Away from the keyboard I play chess, volleyball and cricket.</p>
        <h3>What I am drawn to</h3>
        <ul className="interests">{interests.map((i) => <li key={i}>{i}</li>)}</ul>
      </div>
      <div className="journey">
        <h3>The journey so far</h3>
        <ol>{journey.map((j) => <li key={j.title}><time>{j.when}</time><h4>{j.title}</h4><p>{j.body}</p></li>)}</ol>
      </div>
    </section>

    <section id="capabilities" className="caps">
      <div className="wrap">
        <header className="head"><h2>Capabilities</h2><p>Grouped by how I have actually used them. No percentage scores.</p></header>
        <div className="matrix">
          <div className="cols" aria-hidden="true"><span /><span>{levels[1]}</span><span>{levels[2]}</span><span>Applied</span></div>
          {skills.map((s) => (
            <div className="row" key={s.name}>
              <div className="skill"><Icon name={s.icon} /><div><h3>{s.name}</h3><p>{s.tools}</p></div></div>
              <div className="track" role="img" aria-label={levels[s.level]} style={{ '--l': s.level }}><i /><i /><i /><b /></div>
              <p className="proof"><strong>{levels[s.level]}</strong>{s.proof}</p>
            </div>
          ))}
        </div>
        <div className="certs"><h3>Certifications and seminars</h3><ul>{certifications.map((c) => <li key={c}>{c}</li>)}</ul></div>
      </div>
    </section>

    <Work />
    <Services />
  </>);
}
