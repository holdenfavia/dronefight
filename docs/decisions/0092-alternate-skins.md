# ADR-0092: Alternate skins for the ten

- **Status:** Accepted
- **Date:** 2026-12-02
- **Amends:** ADR-0084 (dressed looks get alternates), ADR-0076 (the lobby shares each player's skin)

## Context

Holden asked (2026-12-02) to "add different skins for the characters". The ten roster fighters have one dressed look each (ADR-0084), with the slot, own (ADR-0083) or team (ADR-0081) color as its main piece.

## Decision

- **Four skins per roster fighter:** the default look plus three original alternates (names in `shared/skins.ts`, colors in `client/src/skins.ts`). A skin recolors the look's fixed pieces (tights, hats, gi, iron, guitar, skin tone…) and a few swap a piece: the Blade's Deckhand and Corsair wear a bandana instead of the tricorn, the Yo-yo Kid's Helmet and Retro a skate helmet instead of the cap.
- **The player's color is never part of a skin.** It stays each look's main piece, so fighters are as easy to tell apart as before and personal and team colors work unchanged.
- **Pick on character select:** ‹ name › under the fighter on each player panel (Q steps your own); changing fighter goes back to its default skin. Random draws a skin too. Saved with the setup in the browser.
- **Online:** your skin is part of your lobby pick and of the match start, so everyone sees it; the server checks it against the fighter. CPUs get a random skin.
- **Purely cosmetic:** the sim never reads a skin (Hard rule 2 untouched). River and the seasonal fighters keep a single look for now.

## Alternatives considered

- **Whole new outfits per skin** (new drawing code for each): much more art work per skin; recolors plus a few swapped pieces give clear variety cheaply. New outfits can be added later as more entries.
- **Skins that change the main color:** would clash with slot, personal and team colors.

## Consequences

- Protocol 114 (`skin` on picks, room members and match fighters).
- Sheet of every skin: project files `skins/all-skins.png`.
