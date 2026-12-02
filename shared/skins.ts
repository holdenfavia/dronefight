// Alternate skins (ADR-0092): each of the ten roster fighters has its default look plus three original
// alternates, picked on character select and shown to the whole room online. Purely cosmetic: the sim never
// reads a skin. The player's slot, own or team color still fills each look's main piece. The colors of each
// skin live in client/src/skins.ts; this file only names them so the server can check a pick.

import type { FighterId } from './fighter/fighters.js';

/** Skin names by fighter; index 0 is the default look. Fighters not listed have only their default. */
export const SKIN_NAMES: Partial<Record<FighterId, readonly string[]>> = {
  brawler: ['Classic', 'Golden Champ', 'Midnight', 'Rookie'],
  blade: ['Captain', 'Deckhand', 'Admiral', 'Corsair'],
  spark: ['Hourglass', 'Frost', 'Ember', 'Moon'],
  titan: ['Iron', 'Bronze', 'Obsidian', 'Chrome'],
  ninja: ['Indigo', 'Crimson', 'Snow', 'Forest'],
  gunslinger: ['Bandit', 'All Black', 'Drifter', 'Rodeo'],
  chef: ['Head Chef', 'Night Shift', 'Pastry', 'Grill Master'],
  ghost: ['Gentleman', 'Rose', 'Wraith', 'Golden Era'],
  yoyo: ['Skater', 'Helmet', 'Sunny', 'Retro'],
  bard: ['Busker', 'Rocker', 'Folk', 'Midnight Jazz'],
};

/** How many skins a fighter has (1 = only its default). */
export function skinCount(id: FighterId): number {
  return SKIN_NAMES[id]?.length ?? 1;
}

export function skinName(id: FighterId, skin: number): string {
  return SKIN_NAMES[id]?.[skin] ?? SKIN_NAMES[id]?.[0] ?? 'Default';
}

/** A skin index that exists for this fighter; anything else is its default (0). */
export function validSkin(id: FighterId, skin: unknown): number {
  return typeof skin === 'number' && Number.isInteger(skin) && skin >= 0 && skin < skinCount(id) ? skin : 0;
}

