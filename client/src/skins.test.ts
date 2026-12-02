import { describe, expect, it } from 'vitest';
import { ALL_FIGHTER_IDS } from '../../shared/fighter/fighters';
import { SKIN_NAMES, skinCount } from '../../shared/skins';
import { alternateCount, BASE_LOOK, lookFor } from './skins';

describe('skin looks (ADR-0092)', () => {
  it('draws every skin shared/skins.ts names', () => {
    for (const id of ALL_FIGHTER_IDS) expect(alternateCount(id) + 1, id).toBe(skinCount(id));
    expect(Object.keys(SKIN_NAMES)).toHaveLength(10);
  });

  it('uses the default look for skin 0 or a skin the fighter does not have', () => {
    expect(lookFor('brawler', 0)).toBe(BASE_LOOK);
    expect(lookFor('river', 2)).toBe(BASE_LOOK);
    expect(lookFor('ninja', 9)).toBe(BASE_LOOK);
  });

  it('only overrides what the skin changes', () => {
    const gold = lookFor('brawler', 1);
    expect(gold.brawler.mask).not.toBe(BASE_LOOK.brawler.mask);
    expect(gold.brawler.fullEyes).toBe(BASE_LOOK.brawler.fullEyes);
    expect(gold.blade).toBe(BASE_LOOK.blade);
    expect(lookFor('blade', 1).blade.bandana).toBe(true);
    expect(lookFor('blade', 2).blade.bandana).toBe(false);
  });
});
