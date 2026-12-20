import { useRef, useState } from 'react';
import { img } from './images.js';

// Responsive gallery with a fullscreen, zoomable, keyboard-friendly preview.
export default function Gallery({ p }) {
  const dlg = useRef(null), pane = useRef(null);
  const [i, setI] = useState(0), [zoom, setZoom] = useState(1);
  const n = p.gallery.length, cur = p.gallery[i];
  if (!n) return <p className="empty">Screenshots of this project have not been added yet.</p>;
  const go = (d) => { setI((k) => (k + d + n) % n); setZoom(1); pane.current?.scrollTo(0, 0); };
  const open = (k) => { setI(k); setZoom(1); dlg.current.showModal(); };
  const key = (e) => {
    if (e.key === 'ArrowRight' && n > 1) go(1);
    if (e.key === 'ArrowLeft' && n > 1) go(-1);
    if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, z + 1));
    if (e.key === '-') setZoom((z) => Math.max(1, z - 1));
  };
  return (<>
    <div className={`shots n${n}`}>
      {p.gallery.map((g, k) => (
        <figure key={g.file} className={g.w / g.h > 1.2 ? 'wide' : 'tall'}>
          <button onClick={() => open(k)} aria-label={`Open ${g.title} fullscreen`}>
            <img src={img(p.slug, g.file)} alt={`${p.name}: ${g.title}`} width={g.w} height={g.h} loading="lazy" decoding="async" />
            <span className="zoom" aria-hidden="true">View fullscreen</span>
          </button>
          <figcaption><strong>{g.title}</strong>{g.caption}</figcaption>
        </figure>
      ))}
    </div>
    <dialog ref={dlg} className="lightbox" onKeyDown={key} onClick={(e) => e.target === dlg.current && dlg.current.close()} aria-label={`${p.name} gallery`}>
      <div className="lb-pane" ref={pane}><img src={img(p.slug, cur.file)} alt={`${p.name}: ${cur.title}`} style={{ width: `${zoom * 100}%`, maxWidth: zoom === 1 ? '100%' : 'none', maxHeight: zoom === 1 ? '100%' : 'none' }} /></div>
      <div className="lb-bar">
        <p><strong>{cur.title}</strong><span>{cur.caption}</span></p>
        <div>
          {n > 1 && <button onClick={() => go(-1)}>Previous</button>}
          {n > 1 && <span className="count">{i + 1} of {n}</span>}
          {n > 1 && <button onClick={() => go(1)}>Next</button>}
          <button onClick={() => setZoom((z) => Math.max(1, z - 1))} disabled={zoom === 1} aria-label="Zoom out">−</button>
          <span className="count">{zoom * 100}%</span>
          <button onClick={() => setZoom((z) => Math.min(3, z + 1))} disabled={zoom === 3} aria-label="Zoom in">+</button>
          <button onClick={() => dlg.current.close()}>Close</button>
        </div>
      </div>
    </dialog>
  </>);
}
