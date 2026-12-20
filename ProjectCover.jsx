import { img } from './images.js';
import { statusTone } from './projects.js';

// Real project image when there is one, otherwise a plain typographic panel. No invented product imagery.
export function ProjectCover({ p, eager }) {
  if (!p.cover) return <div className="plain-cover"><span>{p.name}</span><small>Documentation pending</small></div>;
  return <img src={img(p.slug, p.cover)} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export const Status = ({ p }) => <span className="status"><i className="dot" />{statusTone[p.tone]}</span>;
