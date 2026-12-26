/**
 * Hand-drawn cover scenes, one per project that has no live screenshot.
 * Each scene is about what the project actually does, not a generic pattern.
 * Colours come from CSS: --hue is the project's own colour.
 * Animation classes (.s-*) are defined in Plate.astro and run once the cover is in view.
 */

const W = 800;
const H = 500;
const open = (label: string) =>
  `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="plate-svg scene" role="img" aria-label="${label}">
  <defs><pattern id="g-${label.replace(/\W/g, "")}" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" class="grid"/></pattern></defs>
  <rect width="${W}" height="${H}" class="bg"/><rect width="${W}" height="${H}" fill="url(#g-${label.replace(/\W/g, "")})"/>`;

/** NOTAM triage: a flight path over a runway, and a pile of notices sorting itself. */
function notam() {
  const slips = [
    ['01', 'RWY 07L/25R CLSD', true],
    ['02', 'ILS RWY 25R U/S', false],
    ['03', 'GPS UNRELIABLE 40NM', false],
    ['04', 'OBST CRANE 320FT AGL', false],
    ['05', 'TWY B LGT U/S', false],
    ['06', 'APRON 3 WIP', false],
  ] as const;
  let s = open('NOTAM triage');
  // runway in perspective
  s += `<g class="s-fade"><path d="M70 470 L210 300 L250 300 L250 470Z" class="hue-wash"/>
    <path d="M70 470 L210 300 M250 300 L250 470" class="ln"/>
    <path d="M160 470 L230 300" class="ln dash"/>
    <text x="96" y="462" class="t-sm">07L</text></g>`;
  // flight path
  s += `<path id="fp" d="M40 420 C 180 380, 260 190, 420 140 S 640 70, 780 60" class="hue-line dash s-draw"/>`;
  s += `<g class="s-fly"><path d="M-9 -4 L9 0 L-9 4 L-5 0Z" class="hue-fill"/></g>`;
  // the notices, sorting
  slips.forEach(([n, txt, crit], i) => {
    const y = 120 + i * 54;
    s += `<g class="s-slip" style="--k:${i};--from:${(5 - i) * 54 - i * 10}px">
      <rect x="440" y="${y}" width="310" height="42" rx="3" class="${crit ? 'slip crit' : 'slip'}"/>
      <text x="456" y="${y + 26}" class="t-num">${n}</text>
      <text x="494" y="${y + 26}" class="${crit ? 't-crit' : 't'}">${txt}</text>
      ${crit ? `<text x="736" y="${y + 26}" text-anchor="end" class="t-tag">CRITICAL</text>` : ''}
    </g>`;
  });
  s += `<text x="440" y="96" class="t-sm">RANKED FOR THIS FLIGHT · 0.29 MS</text></svg>`;
  return s;
}

/** Studio Crisis Commander: four agents round a human gate, watching a spike happen. */
function crisis() {
  const cx = 400;
  const cy = 200;
  const agents = [
    ['DETECT', 230, 100],
    ['INVESTIGATE', 570, 100],
    ['DECIDE', 570, 300],
    ['REPORT', 230, 300],
  ] as const;
  let s = open('Studio crisis agents');
  agents.forEach(([name, x, y], i) => {
    s += `<path d="M${cx} ${cy} L${x} ${y}" class="ln dash"/>
      <circle r="4" class="hue-fill s-packet" style="--k:${i};offset-path:path('M${cx} ${cy} L${x} ${y}')"/>
      <g class="s-pop" style="--k:${i}"><rect x="${x - 70}" y="${y - 22}" width="140" height="44" rx="22" class="node"/>
      <text x="${x}" y="${y + 5}" text-anchor="middle" class="t">${name}</text></g>`;
  });
  s += `<circle cx="${cx}" cy="${cy}" r="46" class="hub"/><circle cx="${cx}" cy="${cy}" r="46" class="hue-line s-ring"/>
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="t-sm">HUMAN</text>
    <text x="${cx}" y="${cy + 12}" text-anchor="middle" class="t-sm">APPROVES</text>`;
  // telemetry timeline with one crisis spike
  let d = 'M40 420';
  for (let x = 40; x <= 760; x += 10) {
    const spike = Math.exp(-((x - 520) ** 2) / 260) * 70;
    d += ` L${x} ${(420 + Math.sin(x * 0.09) * 5 + Math.sin(x * 0.031) * 7 - spike).toFixed(1)}`;
  }
  s += `<path d="${d}" class="hue-line s-draw"/>
    <circle cx="520" cy="350" r="7" class="hue-fill s-blink"/>
    <text x="40" y="466" class="t-sm">50M+ ROWS · CLICKHOUSE</text>
    <text x="760" y="466" text-anchor="end" class="t-code">SELECT region, z_score(...) -- every number is a query</text></svg>`;
  return s;
}

/** Zeno: training from scratch crawls up; transfer gets there almost at once. */
function zeno() {
  const x0 = 80;
  const x1 = 560;
  const yTop = 90;
  const yBot = 400;
  const target = 130;
  let scratch = `M${x0} ${yBot}`;
  let transfer = `M${x0} ${yBot}`;
  for (let i = 1; i <= 30; i++) {
    const x = x0 + (i / 30) * (x1 - x0);
    scratch += ` L${x.toFixed(1)} ${(yBot - (yBot - target) * (1 - Math.exp(-i / 9))).toFixed(1)}`;
    transfer += ` L${x.toFixed(1)} ${(yBot - (yBot - target + 4) * (1 - Math.exp(-i * 1.6))).toFixed(1)}`;
  }
  let s = open('Zeno transfer learning');
  s += `<path d="M${x0} ${yTop - 20} L${x0} ${yBot} L${x1 + 20} ${yBot}" class="ln"/>
    <path d="M${x0} ${target} L${x1} ${target}" class="ln dash"/>
    <text x="${x1 + 4}" y="${target - 8}" text-anchor="end" class="t-sm">TARGET</text>
    <path d="${scratch}" class="ln strong s-draw slow"/>
    <path d="${transfer}" class="hue-line thick s-draw"/>
    <text x="${x0 + 30}" y="${target - 16}" class="t-hue">transfer · epoch 1</text>
    <text x="${x1 - 10}" y="${target + 40}" text-anchor="end" class="t">scratch · epoch 30</text>
    <text x="${x0}" y="${yBot + 30}" class="t-sm">EPOCHS →</text>`;
  // carbon meter
  const mx = 640;
  s += `<text x="${mx}" y="96" class="t-sm">CO₂ PER RUN</text>
    <rect x="${mx}" y="110" width="44" height="280" rx="3" class="slip"/>
    <rect x="${mx + 4}" y="114" width="36" height="272" rx="2" class="ink-fill s-drain"/>
    <rect x="${mx + 64}" y="110" width="44" height="280" rx="3" class="slip"/>
    <rect x="${mx + 68}" y="362" width="36" height="24" rx="2" class="hue-fill s-rise"/>
    <text x="${mx + 22}" y="414" text-anchor="middle" class="t-sm">SCRATCH</text>
    <text x="${mx + 86}" y="414" text-anchor="middle" class="t-sm">ZENO</text>
    <text x="${mx + 86}" y="350" text-anchor="middle" class="t-hue">−85–99%</text></svg>`;
  return s;
}

/** Thesis: students × features, two feature families, one small readable model. */
function thesis() {
  let s = open('Thesis feature matrix');
  const cols = 12;
  const rows = 8;
  const size = 26;
  const gx = 230;
  const gy = 120;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = (Math.sin(r * 1.7 + c * 0.9) + Math.cos(r * 0.6 - c * 1.3) + 2) / 4;
      const fam = c < 4 ? 'p' : 's';
      s += `<rect x="${gx + c * (size + 4)}" y="${gy + r * (size + 4)}" width="${size}" height="${size}" rx="2"
        class="cell ${fam}" style="--v:${v.toFixed(2)};--k:${r + c}"/>`;
    }
  }
  s += `<path d="M${gx} ${gy - 18} h${4 * (size + 4) - 4}" class="hue-line"/>
    <text x="${gx}" y="${gy - 46}" class="t-hue">HOW THEY</text><text x="${gx}" y="${gy - 28}" class="t-hue">WORKED</text>
    <path d="M${gx + 4 * (size + 4) + 8} ${gy - 18} h${8 * (size + 4) - 12}" class="ln strong"/>
    <text x="${gx + 4 * (size + 4) + 8}" y="${gy - 28}" class="t">WHAT THEY HANDED IN</text>
    <text x="${gx - 16}" y="${gy + 14}" text-anchor="end" class="t-sm">STUDENT 1</text>
    <text x="${gx - 16}" y="${gy + 7 * (size + 4) + 14}" text-anchor="end" class="t-sm">STUDENT N</text>
    <path d="M${gx + cols * (size + 4) + 10} ${gy + 120} h50" class="ln dash s-draw"/>
    <rect x="${gx + cols * (size + 4) + 66}" y="${gy + 80}" width="120" height="80" rx="4" class="node s-pop"/>
    <text x="${gx + cols * (size + 4) + 126}" y="${gy + 116}" text-anchor="middle" class="t">at risk?</text>
    <text x="${gx + cols * (size + 4) + 126}" y="${gy + 136}" text-anchor="middle" class="t-hue">+ why</text></svg>`;
  return s;
}

const scenes: Record<string, () => string> = {
  'acpa-notam': notam,
  'studio-crisis-commander': crisis,
  zeno,
  'ms-thesis': thesis,
};

export function sceneSvg(slug: string): string | null {
  return scenes[slug]?.() ?? null;
}
