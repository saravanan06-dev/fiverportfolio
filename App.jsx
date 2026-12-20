import { lazy, Suspense, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import Home from './Home.jsx';
import Contact from './Contact.jsx';
import { projects } from './projects.js';
const CaseStudy = lazy(() => import('./CaseStudy.jsx'));

const parse = () => {
  const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
  return a === 'work' && projects.some((p) => p.slug === b) ? { slug: b } : { section: a || 'top' };
};

export default function App() {
  const [route, setRoute] = useState(parse);

  const show = (next) => {
    const apply = () => {
      flushSync(() => setRoute(next));
      if (next.slug) scrollTo({ top: 0, behavior: 'instant' });
      else document.getElementById(next.section)?.scrollIntoView({ behavior: 'instant' });
    };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply);
    else apply();
  };

  useEffect(() => {
    const change = () => show(parse());
    addEventListener('hashchange', change);
    if (route.section && route.section !== 'top') document.getElementById(route.section)?.scrollIntoView();
    return () => removeEventListener('hashchange', change);
  }, []);

  // Section links: scroll even when the hash is already current.
  const go = (id) => (e) => {
    if (location.hash === `#/${id}`) { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }
  };

  return (<>
    <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
    <nav className="nav">
      <a className="mark" href="#/top" onClick={go('top')}>
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 29 9.5v13L16 30 3 22.5v-13z" /><path d="M21 11h-8l-2 2.5 2 2.5h6l2 2.5-2 2.5h-8" /></svg>
        <span>Saravanan TechLab</span>
      </a>
      <div>
        {[['about', 'About'], ['capabilities', 'Capabilities'], ['work', 'Work'], ['services', 'Services'], ['contact', 'Contact']].map(([id, t]) => <a key={id} href={`#/${id}`} onClick={go(id)}>{t}</a>)}
      </div>
    </nav>
    <main id="main" tabIndex={-1}>
      {route.slug ? <Suspense fallback={<p className="wrap loading">Loading case study</p>}><CaseStudy key={route.slug} slug={route.slug} go={go} /></Suspense> : <Home go={go} />}
    </main>
    <Contact />
  </>);
}
