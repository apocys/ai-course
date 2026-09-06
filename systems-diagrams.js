'use strict';
// Inline SVG diagram library for the systems track.
//
// Why hand-authored SVG rather than generated raster art: these are technical
// explanatory diagrams (memory layouts, pipelines, growth curves), where labelled
// vector shapes communicate the mechanism far better than illustration, and they
// stay legible at any zoom. They also add no binary assets to the repository and
// need no image-generation service.
//
// Every diagram is self-contained (no external CSS/JS), uses the course palette,
// and carries role="img" plus a <title> for assistive technology.

const INK = '#17212d';
const TEAL = '#0f7a6c';
const COPPER = '#a45125';
const MINT = '#e9f6f3';
const LINE = '#cfddda';

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function frame(title, viewBox, body) {
  return `<figure class="diagram"><svg role="img" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">`
    + `<title>${esc(title)}</title>${body}</svg>`
    + `<figcaption>${esc(title)}</figcaption></figure>`;
}

// ---------------------------------------------------------------- session 01
// What actually occupies the context window, drawn to scale as stacked bands.
function contextBudget(labels) {
  const rows = labels.rows; // [[label, share], ...] shares are relative widths
  const total = rows.reduce((sum, r) => sum + r[1], 0);
  let x = 40;
  const bars = rows.map((row, i) => {
    const w = (row[1] / total) * 620;
    const fill = i === rows.length - 1 ? COPPER : (i % 2 ? TEAL : '#2f9d8c');
    const cell = `<rect x="${x.toFixed(1)}" y="70" width="${w.toFixed(1)}" height="54" fill="${fill}" opacity="${i === rows.length - 1 ? 1 : 0.86}"/>`
      + `<text x="${(x + w / 2).toFixed(1)}" y="${150 + (i % 2) * 20}" text-anchor="middle" font-size="13" fill="${INK}">${esc(row[0])}</text>`
      + `<line x1="${(x + w / 2).toFixed(1)}" y1="124" x2="${(x + w / 2).toFixed(1)}" y2="${140 + (i % 2) * 20}" stroke="${LINE}" stroke-width="1"/>`;
    x += w;
    return cell;
  }).join('');
  return frame(labels.title, '0 0 700 200',
    `<rect x="40" y="70" width="620" height="54" fill="#fff" stroke="${LINE}"/>`
    + bars
    + `<text x="40" y="52" font-size="14" font-weight="700" fill="${TEAL}">${esc(labels.window)}</text>`
    + `<text x="660" y="52" font-size="12" text-anchor="end" fill="${COPPER}">${esc(labels.reserved)}</text>`);
}

// Same sentence, three tokenizers, different segmentation.
function tokenSplit(labels) {
  const rowY = [70, 118, 166];
  const body = labels.rows.map((row, i) => {
    let x = 150;
    const cells = row.tokens.map(tok => {
      const w = Math.max(26, tok.length * 9 + 14);
      const cell = `<rect x="${x}" y="${rowY[i] - 18}" width="${w}" height="30" rx="4" fill="${MINT}" stroke="${TEAL}"/>`
        + `<text x="${x + w / 2}" y="${rowY[i] + 2}" text-anchor="middle" font-size="12" font-family="ui-monospace,monospace" fill="${INK}">${esc(tok)}</text>`;
      x += w + 5;
      return cell;
    }).join('');
    return `<text x="30" y="${rowY[i] + 2}" font-size="12" font-weight="700" fill="${TEAL}">${esc(row.name)}</text>`
      + cells
      + `<text x="${x + 8}" y="${rowY[i] + 2}" font-size="12" font-weight="700" fill="${COPPER}">${row.tokens.length}</text>`;
  }).join('');
  return frame(labels.title, '0 0 700 210', body);
}

// ---------------------------------------------------------------- session 02
// Prefill is parallel across positions; decode is sequential. This is the single
// most load-bearing idea for reasoning about latency.
function prefillDecode(labels) {
  const cells = [];
  for (let i = 0; i < 6; i++) {
    cells.push(`<rect x="${60 + i * 46}" y="66" width="40" height="34" rx="4" fill="${TEAL}" opacity="0.9"/>`);
  }
  for (let i = 0; i < 4; i++) {
    cells.push(`<rect x="${60 + i * 92}" y="168" width="40" height="34" rx="4" fill="${COPPER}" opacity="0.9"/>`);
    if (i < 3) {
      cells.push(`<path d="M${104 + i * 92} 185 L${148 + i * 92} 185" stroke="${COPPER}" stroke-width="2" marker-end="url(#ar)"/>`);
    }
  }
  return frame(labels.title, '0 0 700 240',
    `<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${COPPER}"/></marker></defs>`
    + `<text x="30" y="44" font-size="14" font-weight="700" fill="${TEAL}">${esc(labels.prefill)}</text>`
    + `<text x="30" y="146" font-size="14" font-weight="700" fill="${COPPER}">${esc(labels.decode)}</text>`
    + cells.join('')
    + `<text x="350" y="122" font-size="12" fill="${INK}">${esc(labels.prefillNote)}</text>`
    + `<text x="430" y="224" font-size="12" fill="${INK}">${esc(labels.decodeNote)}</text>`);
}

// Where memory actually goes: the weight estimate is only part of the total.
function memoryStack(labels) {
  const segs = labels.segments; // [[label, gb], ...]
  const total = segs.reduce((s, x) => s + x[1], 0);
  let y = 60;
  const body = segs.map((seg, i) => {
    const h = (seg[1] / total) * 150;
    const fill = i === 0 ? TEAL : (i === 1 ? '#2f9d8c' : COPPER);
    const cell = `<rect x="60" y="${y.toFixed(1)}" width="150" height="${h.toFixed(1)}" fill="${fill}" opacity="0.9" stroke="#fff"/>`
      + `<text x="230" y="${(y + h / 2 + 4).toFixed(1)}" font-size="13" fill="${INK}">${esc(seg[0])} — <tspan font-weight="700">${seg[1]} GB</tspan></text>`;
    y += h;
    return cell;
  }).join('');
  return frame(labels.title, '0 0 700 240',
    body
    + `<text x="60" y="44" font-size="13" font-weight="700" fill="${TEAL}">${esc(labels.caption)}</text>`
    + `<text x="60" y="${(y + 22).toFixed(1)}" font-size="13" font-weight="700" fill="${COPPER}">${esc(labels.total)} ${total} GB</text>`);
}

// ---------------------------------------------------------------- session 03
// KV cache grows linearly with context and with concurrency: the product is what
// exhausts memory in production.
function kvGrowth(labels) {
  const pts = labels.points; // [[context, gb], ...]
  const maxGb = Math.max(...pts.map(p => p[1]));
  const x0 = 70, y0 = 190, w = 560, h = 140;
  const path = pts.map((p, i) => {
    const x = x0 + (i / (pts.length - 1)) * w;
    const y = y0 - (p[1] / maxGb) * h;
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  const dots = pts.map((p, i) => {
    const x = x0 + (i / (pts.length - 1)) * w;
    const y = y0 - (p[1] / maxGb) * h;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${COPPER}"/>`
      + `<text x="${x.toFixed(1)}" y="${(y - 12).toFixed(1)}" text-anchor="middle" font-size="11" fill="${INK}">${p[1]} GB</text>`
      + `<text x="${x.toFixed(1)}" y="${y0 + 20}" text-anchor="middle" font-size="11" fill="${TEAL}">${esc(p[0])}</text>`;
  }).join('');
  return frame(labels.title, '0 0 700 230',
    `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${LINE}" stroke-width="2"/>`
    + `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h - 10}" stroke="${LINE}" stroke-width="2"/>`
    + `<path d="${path}" fill="none" stroke="${COPPER}" stroke-width="2.5"/>`
    + dots
    + `<text x="${x0}" y="34" font-size="13" font-weight="700" fill="${TEAL}">${esc(labels.caption)}</text>`);
}

// ---------------------------------------------------------------- session 04
// A surface is a context policy: each one injects different material.
function surfaceInjection(labels) {
  const sources = labels.sources; // [label, label, label]
  const body = sources.map((s, i) => {
    const y = 50 + i * 52;
    return `<rect x="30" y="${y}" width="180" height="38" rx="6" fill="${MINT}" stroke="${TEAL}"/>`
      + `<text x="120" y="${y + 24}" text-anchor="middle" font-size="12" fill="${INK}">${esc(s)}</text>`
      + `<path d="M212 ${y + 19} L300 ${y + 19}" stroke="${TEAL}" stroke-width="2" marker-end="url(#ar2)"/>`;
  }).join('');
  return frame(labels.title, '0 0 700 250',
    `<defs><marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${TEAL}"/></marker></defs>`
    + body
    + `<rect x="305" y="46" width="200" height="${sources.length * 52 - 10}" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/>`
    + `<text x="405" y="${30 + sources.length * 26}" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">${esc(labels.window)}</text>`
    + `<path d="M508 ${20 + sources.length * 26} L580 ${20 + sources.length * 26}" stroke="${COPPER}" stroke-width="2" marker-end="url(#ar2)"/>`
    + `<text x="600" y="${24 + sources.length * 26}" font-size="13" font-weight="700" fill="${COPPER}">${esc(labels.output)}</text>`);
}

const DIAGRAM_CSS = '.diagram{margin:1.4rem 0;background:#fff;border:1px solid var(--line);border-radius:14px;padding:1rem}'
  + '.diagram svg{width:100%;height:auto;display:block}'
  + '.diagram figcaption{margin-top:.6rem;font-size:.82rem;color:var(--teal);font-weight:750;text-align:center}';

module.exports = { contextBudget, tokenSplit, prefillDecode, memoryStack, kvGrowth, surfaceInjection, DIAGRAM_CSS };
