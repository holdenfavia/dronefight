import { describe, expect, it } from 'vitest';
import { validSkin } from './skins.js';
import { parseClientMessage } from './protocol.js';

describe('alternate skins (ADR-0092)', () => {
  it('falls back to the default look for a skin that does not exist', () => {
    expect(validSkin('brawler', 3)).toBe(3);
    expect(validSkin('brawler', 4)).toBe(0);
    expect(validSkin('river', 1)).toBe(0);
    expect(validSkin('ninja', 'x')).toBe(0);
  });

  it('checks the skin in a lobby pick against the fighter', () => {
    expect(parseClientMessage(JSON.stringify({ t: 'pick', fighter: 'titan', ready: false, skin: 2 }))).toMatchObject({ skin: 2 });
    expect(parseClientMessage(JSON.stringify({ t: 'pick', fighter: 'river', ready: false, skin: 2 }))).toMatchObject({ skin: 0 });
  });
});
