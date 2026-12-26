/**
 * Deterministic generative "plates": technical-drawing covers for projects.
 * Same slug -> same drawing, every build. Pure SVG strings, themed with CSS vars.
 */

export type PlateKind = 'research' | 'industry' | 'hackathon' | 'client' | 'course' | 'personal';

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 800;
const H = 500;
const f = (n: number) => n.toFixed(1);

/** A smooth path through points (Catmull-Rom -> cubic Bézier). */
function smooth(pts: [number, number][]) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

function traces(r: () => number) {
  // Oscilloscope: stacked signal lines; one of them carries the accent.
  const lines = 7;
  const accent = Math.floor(r() * lines);
  let out = '';
  for (let l = 0; l < lines; l++) {
    const base = 90 + l * 50;
    const pts: [number, number][] = [];
    const amp = 6 + r() * 26;
    const freq = 0.01 + r() * 0.025;
    const phase = r() * 10;
    const spikeAt = 200 + r() * 400;
    for (let x = 40; x <= 760; x += 12) {
      const spike = Math.exp(-((x - spikeAt) ** 2) / 900) * (l === accent ? 70 : 18) * (r() > 0.5 ? 1 : -1);
      pts.push([x, base + Math.sin(x * freq + phase) * amp * 0.5 + (r() - 0.5) * 6 + spike]);
    }
    out += `<path d="${smooth(pts)}" class="${l === accent ? 'acc' : 'ln'}" />`;
  }
  return out;
}

function contours(r: () => number) {
  // Topographic rings around 2–3 centers: research, "finding the signal".
  const cx = 250 + r() * 300;
  const cy = 170 + r() * 160;
  let out = '';
  const rings = 11;
  for (let k = 1; k <= rings; k++) {
    const pts: [number, number][] = [];
    const R = k * 26;
    for (let a = 0; a <= 360; a += 15) {
      const t = (a * Math.PI) / 180;
      const wob = 1 + Math.sin(t * 3 + k * 0.7) * 0.08 + (r() - 0.5) * 0.05;
      pts.push([cx + Math.cos(t) * R * 1.35 * wob, cy + Math.sin(t) * R * wob]);
    }
    out += `<path d="${smooth(pts)}" class="${k === 4 ? 'acc' : 'ln'}" />`;
  }
  out += `<circle cx="${f(cx)}" cy="${f(cy)}" r="4" class="acc-fill" />`;
  out += `<path d="M${f(cx)} ${f(cy)} L${f(cx + 230)} ${f(cy - 120)} L${f(cx + 330)} ${f(cy - 120)}" class="ln thin" />`;
  return out;
}

function blocks(r: () => number) {
  // Site map / wireframe: nested rectangles on a grid.
  let out = '';
  const cols = 6;
  const cw = 110;
  for (let i = 0; i < 9; i++) {
    const c = Math.floor(r() * cols);
    const w = (1 + Math.floor(r() * 3)) * cw - 14;
    const x = 70 + c * cw;
    const y = 60 + Math.floor(r() * 6) * 62;
    const h = (1 + Math.floor(r() * 2)) * 62 - 14;
    if (x + w > 760) continue;
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="${i === 2 ? 'acc' : 'ln'}" />`;
    out += `<path d="M${x + 12} ${y + 16} h${Math.min(w - 24, 60 + r() * 80)}" class="ln thick" />`;
  }
  return out;
}

function bars(r: () => number) {
  // Retrieval scores / histogram with a highlighted top-k.
  let out = '';
  const n = 26;
  const bw = 720 / n;
  const k = 3 + Math.floor(r() * 4);
  const vals = Array.from({ length: n }, (_, i) => Math.exp(-i / (5 + r() * 4)) * 0.9 + r() * 0.1).sort((a, b) => b - a);
  vals.forEach((v, i) => {
    const h = v * 330;
    out += `<rect x="${f(40 + i * bw + 3)}" y="${f(430 - h)}" width="${f(bw - 6)}" height="${f(h)}" class="${i < k ? 'acc-fill soft' : 'ln'}" />`;
  });
  out += `<path d="M40 ${f(430 - vals[k - 1] * 330 - 8)} H760" class="acc dash" />`;
  return out;
}

function field(r: () => number) {
  // Dot field with a decision boundary: classic ML.
  let out = '';
  const a = r() * 0.6 - 0.3;
  for (let i = 0; i < 170; i++) {
    const x = 50 + r() * 700;
    const y = 50 + r() * 400;
    const side = y - (250 + (x - 400) * a) > (r() - 0.5) * 60;
    out += side
      ? `<circle cx="${f(x)}" cy="${f(y)}" r="3.2" class="ln" />`
      : `<circle cx="${f(x)}" cy="${f(y)}" r="2.6" class="ink-fill" />`;
  }
  out += `<path d="M30 ${f(250 - 370 * a)} L770 ${f(250 + 370 * a)}" class="acc" />`;
  return out;
}

const byKind: Record<PlateKind, (r: () => number) => string> = {
  research: contours,
  industry: traces,
  hackathon: traces,
  client: blocks,
  course: bars,
  personal: field,
};

export function plateSvg(slug: string, kind: PlateKind, label: string, index: number) {
  const r = rng(hash(slug));
  const art = byKind[kind](r);
  const fig = `FIG. ${String(index).padStart(2, '0')}`;
  const coord = `${(r() * 90).toFixed(2)}°, ${(r() * 180).toFixed(2)}°`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="plate-svg" aria-hidden="true" focusable="false">
  <defs><pattern id="g-${slug}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" class="grid" /></pattern></defs>
  <rect width="${W}" height="${H}" class="bg" />
  <rect width="${W}" height="${H}" fill="url(#g-${slug})" />
  <g class="art">${art}</g>
  <g class="anno">
    <path d="M20 20h28M20 20v28M780 480h-28M780 480v-28M780 20h-28M780 20v28M20 480h28M20 480v-28" class="ln" />
    <text x="40" y="468">${fig} — ${label.toUpperCase()}</text>
    <text x="760" y="40" text-anchor="end">${coord}</text>
  </g>
</svg>`;
}
