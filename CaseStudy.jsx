import { useEffect } from 'react';
import { projects } from './projects.js';
import { ProjectCover, Status } from './ProjectCover.jsx';
import Gallery from './Gallery.jsx';

const FLAG = { shown: 'Visible in screenshots', planned: 'Planned', design: 'In the design', stated: 'Stated in project brief', unclear: 'Not confirmed' };

export default function CaseStudy({ slug, go }) {
  const n = projects.findIndex((p) => p.slug === slug), p = projects[n], next = projects[(n + 1) % projects.length];
  useEffect(() => { document.title = `${p.name} | Saravanan TechLab`; return () => { document.title = 'Saravanan TechLab'; }; }, [p]);
  const detailed = !!p.problem;
  return (
    <article className="case" style={{ '--accent': p.accent }}>
      <div className="case-cover" style={{ '--ar': p.coverAr, '--maxh': p.maxH || '74svh', viewTransitionName: 'cover' }}><ProjectCover p={p} eager /></div>
      <header className="wrap case-head">
        <a href="#/work" onClick={go('work')}>Back to all work</a>
        <h1>{p.name}</h1>
        <p className="sub">{p.subtitle}</p>
        <p className="lede">{p.line}</p>
        <dl className="facts">
          <div><dt>Implementation status</dt><dd><Status p={p} /></dd></div>
          <div><dt>Field</dt><dd>{p.field}</dd></div>
          <div><dt>Timeline</dt><dd>{p.timeline ?? 'Not yet published'}</dd></div>
        </dl>
        {p.disclaimer && <p className="disclaimer" role="note">{p.disclaimer}</p>}
      </header>

      {detailed ? (<>
        <section className="wrap split"><div><h2>The problem</h2><p>{p.problem}</p></div><div><h2>The solution</h2><p>{p.solution}</p></div></section>
        <section className="wrap"><h2>Workflow</h2>
          <ol className="flow">{p.workflow.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
        {p.layers && <section className="wrap"><h2>Three safety layers</h2>
          <ol className="layers">{p.layers.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>}
        <section className="wrap"><h2>Gallery</h2><Gallery p={p} /></section>
        {p.numbers && <section className="wrap"><h2>Reading the numbers</h2>
          <p className="lead2">These figures appear in the screenshots as demo values. They have not been independently validated. A confidence score is how sure the system says it is about one signal. It is not the measured accuracy of the model.</p>
          <dl className="nums">{p.numbers.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p className="small">The dashboard and the forecast panels show different confidence values (83% and 75%). Which one applies to a given run is still to be confirmed.</p></section>}
        {p.specs && <section className="wrap"><h2>Design specifications</h2>
          <dl className="specs">{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>}
        <section className="wrap"><h2>Key features</h2>
          <ul className="feat">{p.features.map(([t, f]) => <li key={t}><span>{t}</span><em className={`flag ${f}`}>{FLAG[f]}</em></li>)}</ul></section>
        <section className="wrap"><h2>Technology</h2><ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>{p.stackNote && <p className="small">{p.stackNote}</p>}</section>
        <section className="wrap split"><div><h2>Challenges</h2><ul className="plain">{p.challenges.map((c) => <li key={c}>{c}</li>)}</ul></div><div><h2>Future improvements</h2><ul className="plain">{p.future.map((c) => <li key={c}>{c}</li>)}</ul></div></section>
      </>) : (
        <section className="wrap"><p className="empty">The problem, solution, workflow and technology for this project will appear here once they are documented. No placeholder images are shown.</p></section>
      )}
      <a className="next" href={`#/work/${next.slug}`}><span>Next case study</span><strong>{next.name}</strong></a>
    </article>
  );
}
