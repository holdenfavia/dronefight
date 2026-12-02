// The colors of every dressed look (ADR-0084) and of the alternate skins (ADR-0092; names in shared/skins.ts).
// A skin overrides some of the default look's fixed colors, and a few swap a piece (the Blade's bandana, the
// Yo-yo Kid's helmet). The player's slot, own or team color is never part of a skin: it stays each look's main
// piece, so fighters are still easy to tell apart.

import type { FighterId } from '../../shared/fighter/fighters';
import { validSkin } from '../../shared/skins';

/** Skin tones used by the looks. */
const TONE: Record<'light' | 'tan' | 'olive' | 'brown' | 'deep', { skin: string; skinShade: string }> = {
  light: { skin: '#f2c9a0', skinShade: '#d9a77a' },
  tan: { skin: '#d9a77a', skinShade: '#b9875a' },
  olive: { skin: '#c68a5a', skinShade: '#a46c40' },
  brown: { skin: '#8d5a3b', skinShade: '#6e4329' },
  deep: { skin: '#5e3a24', skinShade: '#472a18' },
};

/** The default look of the ten: fixed colors around the slot color. */
export const BASE_LOOK = {
  ...TONE.light,
  gold: '#e8b23a',
  steel: '#c7ced6',
  denim: '#3f5f8f',
  brawler: { tights: '#1b1b1b', wrap: '#1b1b1b', mask: '#ffffff', fullEyes: '#ff3b1f' },
  blade: { pants: '#3d2a1c', boots: '#141414', shirt: '#f1e6cf', hat: '#141414', beard: '#3a2418', bandana: false },
  spark: { beard: '#f4f4f4', staff: '#6b4226', sand: '#f0c050', glass: '#e8f4ff' },
  titan: { iron: '#7b828a', ironDark: '#555c64', rivet: '#c9ced3', hot: '#ffb000', rust: '#a65a2a' },
  ninja: { gi: '#26305a', wrap: '#e9e1cf', eyes: '#ffd23a', steel: '#c7ced6' },
  gunslinger: { pants: '#3d2a1c', hat: '#2a1a10', bandana: '#2a4a8a', belt: '#5a3418', bullet: '#c7a35a', hot: '#ffd23a' },
  chef: { jacket: '#fafafa', pants: '#333333', mustache: '#2a1a10', pan: '#2f3338', flame: '#ff9a1a' },
  ghost: { skin: '#d8fff0', hat: '#1a2a30', glow: '#7affc8' },
  yoyo: { cap: '#d9233a', shoes: '#fafafa', board: '#c8873a', helmet: false },
  bard: { beanie: '#d97a2a', wood: '#d9a046', neck: '#6b4226', boots: '#6b4226' },
};

export type Look = typeof BASE_LOOK;
type LookPart = 'brawler' | 'blade' | 'spark' | 'titan' | 'ninja' | 'gunslinger' | 'chef' | 'ghost' | 'yoyo' | 'bard';
type SkinDef = Partial<Omit<Look, LookPart>> & { [P in LookPart]?: Partial<Look[P]> };

/** The alternates by fighter, in the order of SKIN_NAMES (the default, index 0, is BASE_LOOK itself). */
const SKINS: { [P in LookPart]: SkinDef[] } = {
  brawler: [
    // Golden Champ: gold crest, wraps and white tights.
    { ...TONE.olive, brawler: { tights: '#f4efe2', wrap: '#e8b23a', mask: '#e8b23a' } },
    // Midnight: deep violet tights, lilac crest and wraps.
    { ...TONE.brown, brawler: { tights: '#2b1d52', wrap: '#9b8cff', mask: '#c8c0ff', fullEyes: '#c86bff' } },
    // Rookie: blue tights, white wraps, a yellow crest.
    { ...TONE.deep, brawler: { tights: '#1f4f8f', wrap: '#f4f4f4', mask: '#ffd23a' } },
  ],
  blade: [
    // Deckhand: a red bandana, ginger beard, rolled-up work clothes.
    { blade: { bandana: true, hat: '#c0392b', beard: '#c8651f', pants: '#5a4a3a', boots: '#3a2418', shirt: '#f4f4f4' } },
    // Admiral: navy hat, white breeches, a grey beard.
    { ...TONE.tan, blade: { hat: '#1d2a4a', pants: '#ece4d0', boots: '#141414', shirt: '#ffffff', beard: '#bfbfbf' } },
    // Corsair: a black bandana and silver trim.
    { ...TONE.brown, gold: '#c7ced6', blade: { bandana: true, hat: '#1b1b1b', pants: '#2a1a3a', shirt: '#e8d8a8', beard: '#141414' } },
  ],
  spark: [
    // Frost: icy beard and sand, silver stars.
    { ...TONE.tan, gold: '#c7ced6', spark: { beard: '#dff4ff', staff: '#d8e8f0', sand: '#9fe8ff', glass: '#ffffff' } },
    // Ember: a red beard, burning sand, a dark staff.
    { gold: '#ffb000', spark: { beard: '#c8551f', staff: '#2a1a10', sand: '#ff7a2a', glass: '#fff0e0' } },
    // Moon: grey beard, pale moonlit sand, white stars.
    { ...TONE.brown, gold: '#f4f4f4', spark: { beard: '#9aa0b0', staff: '#4a4a5a', sand: '#e8e8ff', glass: '#f0f0ff' } },
  ],
  titan: [
    // Bronze: a bronze colossus with green patina.
    { titan: { iron: '#b07a3a', ironDark: '#7a5226', rivet: '#ffd28a', rust: '#3f8f7a' } },
    // Obsidian: black glass with violet rivets and a violet furnace.
    { titan: { iron: '#3a3a44', ironDark: '#22222a', rivet: '#a078ff', rust: '#5a3a7a', hot: '#c86bff' } },
    // Chrome: polished, factory fresh.
    { titan: { iron: '#c7ced6', ironDark: '#8d939a', rivet: '#ffffff', rust: '#9fb4c8' } },
  ],
  ninja: [
    // Crimson gi, black wraps.
    { ninja: { gi: '#7a1a1f', wrap: '#1b1b1b' } },
    // Snow: white gi, ice-blue wraps and eyes.
    { ...TONE.tan, ninja: { gi: '#dfe6ee', wrap: '#8ab0d0', eyes: '#38e8ff' } },
    // Forest: green gi, tan wraps, lime eyes.
    { ...TONE.brown, ninja: { gi: '#2f4a2a', wrap: '#c8b48a', eyes: '#b0ff5a' } },
  ],
  gunslinger: [
    // All Black: black hat and bandana, silver bullets.
    { gunslinger: { hat: '#141414', bandana: '#1b1b1b', pants: '#2a2a2a', belt: '#1b1b1b', bullet: '#c7ced6' } },
    // Drifter: a dusty tan hat and a red bandana.
    { ...TONE.brown, gunslinger: { hat: '#c8a878', bandana: '#c0392b', pants: '#6b5a44', belt: '#7a4a28' } },
    // Rodeo: a white hat, purple bandana, jeans.
    { ...TONE.olive, gunslinger: { hat: '#f4efe2', bandana: '#7a2a8a', pants: '#3f5f8f', belt: '#3a2418' } },
  ],
  chef: [
    // Night Shift: black jacket and toque, copper pan, grey mustache.
    { chef: { jacket: '#2e2e34', pants: '#1b1b1b', mustache: '#d8d8d8', pan: '#b0603a' } },
    // Pastry: pink jacket, a blond mustache, a steel pan.
    { ...TONE.brown, chef: { jacket: '#ffd6e4', pants: '#6b4a3a', mustache: '#d9a046', pan: '#9aa3ad' } },
    // Grill Master: cream jacket, jeans, cast iron and a red-hot flame.
    { ...TONE.olive, chef: { jacket: '#f4efe2', pants: '#3f5f8f', mustache: '#141414', pan: '#1b1b1b', flame: '#ff3b1f' } },
  ],
  ghost: [
    // Rose: a pink specter.
    { ghost: { skin: '#ffe0f0', hat: '#3a1a2a', glow: '#ff7ac8' } },
    // Wraith: cold blue.
    { ghost: { skin: '#d8ecff', hat: '#101a3a', glow: '#7ab8ff' } },
    // Golden Era: a white top hat and a golden glow.
    { ghost: { skin: '#fff4d0', hat: '#f4efe2', glow: '#ffd23a' } },
  ],
  yoyo: [
    // Helmet: a yellow skate helmet, black jeans and board.
    { ...TONE.brown, denim: '#2a2a2a', yoyo: { helmet: true, cap: '#ffd23a', shoes: '#1b1b1b', board: '#2a2a2a' } },
    // Sunny: a green cap, khakis, pink shoes, a cyan board.
    { ...TONE.tan, denim: '#b8a070', yoyo: { cap: '#36d15a', shoes: '#ff5a7a', board: '#38e8ff' } },
    // Retro: a purple helmet, light jeans, a red board.
    { ...TONE.deep, denim: '#6a8fc0', yoyo: { helmet: true, cap: '#7a2a8a', board: '#d9233a' } },
  ],
  bard: [
    // Rocker: black beanie, black jeans, a red guitar.
    { ...TONE.brown, denim: '#2a2a2a', bard: { beanie: '#1b1b1b', wood: '#c0392b', neck: '#1b1b1b', boots: '#141414' } },
    // Folk: a teal beanie, khakis, a dark wood guitar.
    { denim: '#b8a070', bard: { beanie: '#3f8f7a', wood: '#8a5a2a', neck: '#3a2418', boots: '#6b4226' } },
    // Midnight Jazz: a navy beanie, a black guitar with a cream neck.
    { ...TONE.deep, bard: { beanie: '#2a2a5a', wood: '#2a2a2a', neck: '#e8e0d0', boots: '#2a1a10' } },
  ],
};

function isPart(id: FighterId): id is LookPart {
  return id in SKINS;
}

const cache = new Map<string, Look>();

/** The look of a fighter in a skin (0, or a skin it doesn't have, = its default look). */
export function lookFor(id: FighterId, skin = 0): Look {
  const s = validSkin(id, skin);
  if (s === 0 || !isPart(id)) return BASE_LOOK;
  const key = `${id}:${s}`;
  let look = cache.get(key);
  if (!look) {
    const def = SKINS[id][s - 1]!;
    look = { ...BASE_LOOK, ...def, [id]: { ...BASE_LOOK[id], ...def[id] } } as Look;
    cache.set(key, look);
  }
  return look;
}

/** How many alternates each fighter has here (a test checks this matches shared/skins.ts). */
export function alternateCount(id: FighterId): number {
  return isPart(id) ? SKINS[id].length : 0;
}
