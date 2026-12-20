import { useEffect, useRef, useState } from 'react';

// One set of particles, three states: raw data, learned structure, decision signal.
export const STAGES = ['Raw data', 'Learned structure', 'Decision signal'];
const N = 1500;
const rand = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

// cerebrum outline first (it is repeated so it reads crisply), then folds, cerebellum, stem
const OUT = [[-96,8],[-98,-14],[-86,-38],[-66,-56],[-40,-68],[-8,-72],[24,-68],[54,-56],[78,-38],[94,-14],[96,10],[84,28],[62,34],[40,30],[24,42],[-4,48],[-32,42],[-44,28],[-62,32],[-84,26],[-96,8]];
const LINES = [OUT, OUT, OUT, OUT,
  [[-44,28],[-22,18],[2,14],[24,4],[48,-6],[62,-22]],
  [[-4,-72],[-10,-52],[4,-36],[-6,-16],[6,-2],[2,14]],
  [[-66,-56],[-58,-38],[-68,-22],[-52,-10],[-58,8],[-76,8]],
  [[-40,-68],[-34,-48],[-44,-32],[-28,-20],[-36,-2],[-18,4]],
  [[24,-68],[20,-48],[36,-38],[26,-20],[40,-12]],
  [[54,-56],[48,-40],[62,-34],[74,-20],[94,-14]],
  [[-84,26],[-76,8],[-96,-4]], [[62,34],[56,16],[72,8],[96,10]], [[-32,42],[-20,32],[4,34],[20,24],[40,30]],
  [[40,30],[52,46],[72,52],[86,42],[84,28]], [[46,40],[64,42],[84,36]],
  [[24,42],[30,58],[34,76],[46,76],[44,56],[52,46]]];
const inside = ([x, y], poly) => poly.reduce((c, [ax, ay], i) => {
  const [bx, by] = poly[(i + 1) % poly.length];
  return (ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !c : c;
}, false);

function shapes() {
  const scatter = [], brain = [], chart = [];
  for (let i = 0; i < N; i++) {
    scatter.push([(rand(i, 1) - .5) * 2.3, (rand(i, 2) - .5) * 1.9, (rand(i, 3) - .5) * 1.6]);
    // side profile of a brain: outline and folds drawn densely, tissue filled lightly
    let q;
    if (i % 100 < 58) {
      const L = LINES[i % LINES.length], k = rand(i, 4) * (L.length - 1), n = Math.floor(k), f = k - n;
      q = [L[n][0] + (L[n + 1][0] - L[n][0]) * f, L[n][1] + (L[n + 1][1] - L[n][1]) * f];
    } else {
      for (let k = 0; ; k++) { q = [rand(i, 20 + k) * 200 - 100, rand(i, 60 + k) * 160 - 80]; if (inside(q, LINES[0])) break; }
    }
    brain.push([q[0] / 92 + (rand(i, 7) - .5) * .02, q[1] / 92 + (rand(i, 8) - .5) * .02, (rand(i, 5) - .5) * .28]);
    // price-like series: line, volume bars, forecast band
    const t = rand(i, 6), px = t * 2.1 - 1.05;
    const line = .1 - .42 * t - .2 * Math.sin(t * 9) - .08 * Math.sin(t * 23);
    if (i % 10 < 5) chart.push([px, line + (rand(i, 7) - .5) * .035, 0]);
    else if (i % 10 < 8) { const b = Math.floor(t * 28); chart.push([b / 28 * 2.1 - 1.03, .72 - rand(i, 8) * (.08 + .28 * rand(b, 9)), 0]); }
    else { const s = .66 + t * .34; chart.push([s * 2.1 - 1.05, .1 - .42 * s - .2 * Math.sin(s * 9) + (rand(i, 7) - .5) * (s - .64) * 1.3, 0]); }
  }
  return [scatter, brain, chart];
}

export default function Field() {
  const ref = useRef(null);
  const [stage, setStage] = useState(1);
  const target = useRef(1);
  const hold = useRef(0);
  target.current = stage;

  useEffect(() => {
    const c = ref.current, g = c.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const S = shapes();
    const pos = S[calm ? 1 : 0].map((p) => [...p]);
    let glow = calm ? 1 : 0, w, h, raf, t = 0, mx = 0, my = 0, seen = true;
    const size = () => {
      const d = Math.min(devicePixelRatio, 2);
      w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    };
    const draw = () => {
      if (!calm) t += .006;
      const T = S[target.current], brainy = target.current === 1;
      g.clearRect(0, 0, w, h);
      g.globalCompositeOperation = 'lighter';
      const rot = brainy ? Math.sin(t * .8) * .28 + mx * .25 : mx * .12;
      const cos = Math.cos(rot), sin = Math.sin(rot), r = Math.min(w * .41, h * .55);
      const pts = [];
      for (let i = 0; i < N; i++) {
        const p = pos[i], q = T[i], ease = calm ? 1 : .025 + rand(i, 11) * .04;
        p[0] += (q[0] - p[0]) * ease; p[1] += (q[1] - p[1]) * ease; p[2] += (q[2] - p[2]) * ease;
        const x = p[0] * cos - p[2] * sin, z = p[0] * sin + p[2] * cos, f = 2.8 / (2.8 + z);
        const sx = w / 2 + x * r * f, sy = h / 2 + (p[1] + my * .05) * r * f;
        pts.push([sx, sy]);
        g.fillStyle = i % 9 === 0 ? 'rgba(255,255,255,.85)' : i % 3 ? `rgba(41,231,255,${.28 + .5 * (f - .7)})` : `rgba(70,115,255,${.55 + .4 * (f - .7)})`;
        const s = (i % 41 === 0 ? 3.2 : 1.7) * f;
        g.fillRect(sx - s / 2, sy - s / 2, s, s);
      }
      glow += ((brainy ? 1 : 0) - glow) * (calm ? 1 : .03);
      if (brainy) glow = Math.max(glow, calm ? 1 : glow);
      if (glow > .02) { // the anatomy, traced in light
        g.lineJoin = g.lineCap = 'round';
        LINES.slice(3).forEach((L) => {
          g.beginPath();
          const P = L.map(([a, b]) => {
            const x = (a / 92) * cos, z = (a / 92) * sin, f = 2.8 / (2.8 + z);
            return [w / 2 + x * r * f, h / 2 + (b / 92 + my * .05) * r * f];
          });
          g.moveTo(...P[0]);
          for (let k = 1; k < P.length - 1; k++) g.quadraticCurveTo(...P[k], (P[k][0] + P[k + 1][0]) / 2, (P[k][1] + P[k + 1][1]) / 2);
          g.lineTo(...P.at(-1));
          for (const [lw, al] of [[7, .07], [1.3, .55]]) { g.lineWidth = lw; g.strokeStyle = `rgba(41,231,255,${al * glow ** 3})`; g.stroke(); }
        });
      }
      if (brainy) { // synapses between nearby anchor points
        g.lineWidth = .6;
        for (let i = 0; i < 420; i += 2) for (let j = i + 2; j < 420; j += 2) {
          const dx = pts[i][0] - pts[j][0], dy = pts[i][1] - pts[j][1], d = Math.hypot(dx, dy);
          if (d < r * .13) {
            g.strokeStyle = `rgba(41,231,255,${.16 * (1 - d / (r * .13))})`;
            g.beginPath(); g.moveTo(...pts[i]); g.lineTo(...pts[j]); g.stroke();
          }
        }
      }
      g.globalCompositeOperation = 'source-over';
      if (!calm && seen) raf = requestAnimationFrame(draw);
    };
    const redraw = () => { cancelAnimationFrame(raf); draw(); };
    const move = (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) redraw(); });
    const ro = new ResizeObserver(() => { size(); redraw(); });
    size(); ro.observe(c); io.observe(c); addEventListener('pointermove', move);
    c.redraw = redraw;
    const cycle = setInterval(() => { if (!calm && Date.now() > hold.current) setStage((s) => (s + 1) % 3); }, 5200);
    return () => { cancelAnimationFrame(raf); clearInterval(cycle); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', move); };
  }, []);

  useEffect(() => { ref.current.redraw?.(); }, [stage]);

  return (
    <div className="field">
      <canvas ref={ref} role="img" aria-label={`Particle illustration: ${STAGES[stage]}`} />
      <div className="stages" role="group" aria-label="Illustration stage">
        {STAGES.map((s, i) => (
          <button key={s} aria-pressed={stage === i} onClick={() => { hold.current = Date.now() + 20000; setStage(i); }}>{s}</button>
        ))}
      </div>
    </div>
  );
}
