// The Frozen Pond (seasonal stage, ADR-0093): a frozen forest pond on a bright winter day. Only looks, nothing here
// touches the fight. The ice of the pond is the main floor (slippery in the sim); a wooden dock (left), a fallen
// log (right) and an arched footbridge (high middle) are the pass-through platforms. Snowy mountains and a pine
// forest behind, light snow drifting.

import type { Platform, StageDef } from '../../shared/fighter/stages';
import { PALETTE, POND } from './config';
import type { Layer, View } from './stageDetail';
import { pine, rect, snowCap, tint } from './winterStage';

const P = Math.PI;

/** A clear winter sky: pale blue, a low white sun. */
export function drawPondSky(v: View): void {
  const ctx = v.ctx;
  const g = ctx.createLinearGradient(0, 0, 0, v.h);
  g.addColorStop(0, v.purple ? PALETTE.purpleTop : POND.skyTop);
  g.addColorStop(0.75, v.purple ? PALETTE.purpleHorizon : POND.skyHorizon);
  g.addColorStop(1, v.purple ? '#f0dcff' : POND.skyBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, v.w, v.h);
  const sx = v.w * 0.22 - v.camX * 0.02, sy = v.h * 0.2, r = v.h * 0.35;
  const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
  sg.addColorStop(0, 'rgba(255,255,250,0.95)');
  sg.addColorStop(0.08, 'rgba(255,250,235,0.6)');
  sg.addColorStop(1, 'rgba(255,250,235,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, v.w, v.h);
  // Thin high clouds.
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 5; i++) {
    const cx = ((i * 431 + v.time * (0.1 + i * 0.02) - v.camX * 0.06) % (v.w + 500) + v.w + 500) % (v.w + 500) - 250;
    const cy = v.h * (0.1 + (i % 3) * 0.07);
    ctx.beginPath();
    ctx.ellipse(cx, cy, v.h * 0.18, v.h * 0.02, 0, 0, P * 2);
    ctx.fill();
  }
}

/** Snowy mountains, then a pine forest down to the far shore. */
export function drawPondBackdrop(v: View, layer: (parallax: number, zoomK: number, horizon: number) => Layer): void {
  const ctx = v.ctx;
  // Mountains: jagged peaks with snow on top.
  const far = layer(0.04, 0.5, 0.68);
  const peak = (wx: number) => 230 + Math.abs(Math.sin(wx * 0.0035 + 1)) * 160 + Math.sin(wx * 0.011) * 30;
  ctx.fillStyle = tint(v, POND.mountain, '#8a63c9');
  ctx.beginPath();
  ctx.moveTo(0, v.h);
  for (let px = 0; px <= v.w + 20; px += 16) ctx.lineTo(px, far.y(peak((px - v.w / 2) / far.s)));
  ctx.lineTo(v.w, v.h);
  ctx.fill();
  // Snow down from each ridge, deeper on the high peaks.
  ctx.beginPath();
  for (let px = 0; px <= v.w + 16; px += 16) ctx.lineTo(px, far.y(peak((px - v.w / 2) / far.s)));
  for (let px = Math.ceil((v.w + 16) / 16) * 16; px >= 0; px -= 16) {
    const h = peak((px - v.w / 2) / far.s);
    ctx.lineTo(px, far.y(h - 40 - (h - 200) * 0.45 - Math.sin(px * 0.13) * 8));
  }
  ctx.closePath();
  ctx.fillStyle = tint(v, '#f6f9ff', '#e0d0ff');
  ctx.fill();
  // Forest rows, far to near.
  for (const [parallax, zoomK, horizon, base, color, step] of [
    [0.12, 0.55, 0.76, 40, POND.forestFar, 46],
    [0.22, 0.65, 0.82, 20, POND.forestNear, 64],
  ] as const) {
    const L = layer(parallax, zoomK, horizon);
    ctx.fillStyle = tint(v, POND.snowBank, '#c9b0f0');
    ctx.fillRect(0, L.y(base), v.w, v.h);
    for (let i = -40; i <= 40; i++) {
      const tx = i * step + ((i * 37) % 23);
      const x = L.x(tx);
      if (x < -60 || x > v.w + 60) continue;
      pine(ctx, x, L.y(base), (70 + ((i * 29) & 31)) * L.s, tint(v, color, '#4a2f7a'), tint(v, '#f6f9ff', '#d9c8ff'));
    }
  }
  // The near shore: a snowbank.
  const shore = layer(0.35, 0.75, 0.9);
  ctx.fillStyle = tint(v, POND.snowBank, '#d9c8ff');
  ctx.beginPath();
  ctx.moveTo(0, v.h);
  for (let px = 0; px <= v.w + 20; px += 20) {
    const wx = (px - v.w / 2) / shore.s;
    ctx.lineTo(px, shore.y(8 + Math.sin(wx * 0.01) * 6));
  }
  ctx.lineTo(v.w, v.h);
  ctx.fill();
}

function dock(v: View, p: Platform, ice: number): void {
  // Posts down into the ice, then the planks.
  for (const x of [p.x1 + 12, (p.x1 + p.x2) / 2, p.x2 - 12]) rect(v, x - 5, ice, x + 5, p.y, tint(v, POND.woodDark, '#3a2a5a'));
  rect(v, p.x1, p.y - 12, p.x2, p.y, tint(v, POND.wood, '#5a4a8a'));
  const ctx = v.ctx;
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = p.x1 + 18; x < p.x2; x += 18) {
    ctx.moveTo(v.sx(x), v.sy(p.y));
    ctx.lineTo(v.sx(x), v.sy(p.y - 12));
  }
  ctx.stroke();
  snowCap(v, p.x1 + 40, p.x2, p.y, 4);
  // A pair of skates hung on the end post.
  ctx.fillStyle = '#fafafa';
  ctx.fillRect(v.sx(p.x2 - 18), v.sy(p.y - 14), 8 * v.s, 12 * v.s);
}

function log(v: View, p: Platform, ice: number): void {
  const ctx = v.ctx;
  // A fallen trunk resting on a snowy rock, the top flat enough to stand on.
  ctx.fillStyle = tint(v, '#8a96a8', '#5a4a8a');
  ctx.beginPath();
  ctx.ellipse(v.sx(p.x1 + 40), v.sy(ice + 30), 46 * v.s, 34 * v.s, 0, 0, P * 2);
  ctx.fill();
  const top = p.y, bot = p.y - 26;
  rect(v, p.x1, bot, p.x2, top, tint(v, POND.bark, '#4a3a6a'));
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = p.x1 + 10; x < p.x2 - 10; x += 22) {
    ctx.moveTo(v.sx(x), v.sy(top - 6));
    ctx.lineTo(v.sx(x + 14), v.sy(top - 10));
  }
  ctx.stroke();
  // The cut end, with rings.
  ctx.fillStyle = tint(v, '#d9b98a', '#7a5ab0');
  ctx.beginPath();
  ctx.ellipse(v.sx(p.x2), v.sy((top + bot) / 2), 7 * v.s, 13 * v.s, 0, 0, P * 2);
  ctx.fill();
  ctx.strokeStyle = POND.bark;
  ctx.beginPath();
  ctx.ellipse(v.sx(p.x2), v.sy((top + bot) / 2), 3.5 * v.s, 7 * v.s, 0, 0, P * 2);
  ctx.stroke();
  snowCap(v, p.x1, p.x2 - 10, top, 5);
}

function bridge(v: View, p: Platform, ice: number): void {
  const ctx = v.ctx;
  const s = v.s;
  // Stone piers down to the ice, a wooden deck and rails.
  for (const x of [p.x1 + 14, p.x2 - 14]) rect(v, x - 12, ice, x + 12, p.y - 10, tint(v, '#8a8f9e', '#5a4a8a'));
  rect(v, p.x1 - 6, p.y - 12, p.x2 + 6, p.y, tint(v, POND.wood, '#5a4a8a'));
  ctx.strokeStyle = tint(v, POND.woodDark, '#3a2a5a');
  ctx.lineWidth = Math.max(1.5, 4 * s);
  ctx.beginPath();
  ctx.moveTo(v.sx(p.x1 - 6), v.sy(p.y + 34));
  ctx.lineTo(v.sx(p.x2 + 6), v.sy(p.y + 34));
  for (let x = p.x1; x <= p.x2; x += 30) {
    ctx.moveTo(v.sx(x), v.sy(p.y));
    ctx.lineTo(v.sx(x), v.sy(p.y + 34));
  }
  ctx.stroke();
  // An arch under the deck.
  ctx.lineWidth = Math.max(1.5, 5 * s);
  ctx.beginPath();
  ctx.moveTo(v.sx(p.x1 + 14), v.sy(p.y - 70));
  ctx.quadraticCurveTo(v.sx(0), v.sy(p.y - 10), v.sx(p.x2 - 14), v.sy(p.y - 70));
  ctx.stroke();
  snowCap(v, p.x1 - 6, p.x2 + 6, p.y + 34, 4);
  snowCap(v, p.x1 - 6, p.x2 + 6, p.y, 3);
  // A wreath on the rail.
  ctx.strokeStyle = tint(v, '#2a6a3a', '#4a2f7a');
  ctx.lineWidth = Math.max(2, 5 * s);
  ctx.beginPath();
  ctx.arc(v.sx(0), v.sy(p.y + 22), 11 * s, 0, P * 2);
  ctx.stroke();
  ctx.fillStyle = '#d8312b';
  ctx.fillRect(v.sx(-4), v.sy(p.y + 12), 8 * s, 6 * s);
}

/** The ice and everything on it. */
export function drawPondStage(v: View, stage: StageDef): void {
  const ctx = v.ctx;
  const main = stage.platforms[0]!;
  const ice = main.y;
  // The ice slab sits on a rocky bank; its face shows the thickness of the ice.
  // Under the ice: the pond's frozen bank, a rocky wedge narrowing into the dark.
  ctx.fillStyle = tint(v, POND.bank, '#3e2a66');
  ctx.beginPath();
  ctx.moveTo(v.sx(main.x1 + 10), v.sy(ice - main.depth));
  ctx.lineTo(v.sx(main.x2 - 10), v.sy(ice - main.depth));
  ctx.lineTo(v.sx(main.x2 - 120), v.sy(ice - main.depth - 160));
  ctx.lineTo(v.sx(main.x2 - 230), v.sy(ice - main.depth - 420));
  ctx.lineTo(v.sx(main.x1 + 230), v.sy(ice - main.depth - 420));
  ctx.lineTo(v.sx(main.x1 + 120), v.sy(ice - main.depth - 160));
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  for (let i = 0; i < 9; i++) {
    const x = main.x1 + 150 + ((i * 97) % (main.x2 - main.x1 - 300));
    const y = ice - main.depth - 30 - ((i * 53) % 200);
    ctx.beginPath();
    ctx.ellipse(v.sx(x), v.sy(y), (16 + (i % 3) * 8) * v.s, 6 * v.s, 0, 0, P * 2);
    ctx.fill();
  }
  // Icicles hanging from the slab.
  ctx.fillStyle = tint(v, '#dff2ff', '#d9c8ff');
  ctx.beginPath();
  for (let x = main.x1 + 24; x < main.x2 - 20; x += 37) {
    const len = 14 + ((x * 7) & 15);
    ctx.moveTo(v.sx(x - 5), v.sy(ice - main.depth));
    ctx.lineTo(v.sx(x + 5), v.sy(ice - main.depth));
    ctx.lineTo(v.sx(x), v.sy(ice - main.depth - len));
  }
  ctx.fill();
  const face = ctx.createLinearGradient(0, v.sy(ice), 0, v.sy(ice - main.depth));
  face.addColorStop(0, tint(v, '#cfeaff', '#d9c8ff'));
  face.addColorStop(1, tint(v, '#6fa8d8', '#7a5ab8'));
  ctx.fillStyle = face;
  ctx.fillRect(v.sx(main.x1), v.sy(ice), (main.x2 - main.x1) * v.s, main.depth * v.s);
  // The ice surface: a thin bright band with streaks, a shine sliding slowly across.
  rect(v, main.x1, ice - 6, main.x2, ice, tint(v, POND.ice, '#e0d0ff'));
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < 14; i++) {
    const x = main.x1 + 20 + ((i * 131) % (main.x2 - main.x1 - 60));
    const y = ice - 14 - ((i * 37) % (main.depth - 24));
    ctx.moveTo(v.sx(x), v.sy(y));
    ctx.lineTo(v.sx(x + 30 + (i % 3) * 14), v.sy(y - 6));
  }
  ctx.stroke();
  const shine = main.x1 + ((v.time * 0.6) % (main.x2 - main.x1 + 200)) - 100;
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.moveTo(v.sx(shine), v.sy(ice));
  ctx.lineTo(v.sx(shine + 26), v.sy(ice));
  ctx.lineTo(v.sx(shine + 6), v.sy(ice - main.depth));
  ctx.lineTo(v.sx(shine - 20), v.sy(ice - main.depth));
  ctx.closePath();
  ctx.fill();
  // Snow drifts at both ends, so the edges read.
  snowCap(v, main.x1, main.x1 + 60, ice, 9);
  snowCap(v, main.x2 - 60, main.x2, ice, 9);
  for (const p of stage.platforms) {
    if (p.solid) continue;
    if (p.y > 150) bridge(v, p, ice);
    else if (p.x1 < 0) dock(v, p, ice);
    else log(v, p, ice);
  }
}
