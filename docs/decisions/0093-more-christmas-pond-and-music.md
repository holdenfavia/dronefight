# ADR-0093: More Christmas: tuning, the Frozen Pond and holiday music

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

The Christmas event (ADR-0091) shipped in November. With December here, Holden asked for three more things at once: playtest and tune the six Christmas fighters, a second winter stage, and holiday music and sounds. Bot matches (Hard CPUs, four players, rooftop) showed Santa winning 74–77% against the pool because the Lump of Coal boosted nearly every hit; the other five sat at 48–52%, in line with the main cast.

## Decision

**Tuning (numbers in `shared/fighter/fighters.ts`, `shared/fighter/config.ts`):**
- Santa: weight 118 → 112; Sleigh Ride (side special) is shorter (46 frames, lunge 820); a smaller chimney landing; lighter Present Drop slams; one gift bomb out at a time.
- The **Lump of Coal** (full Naughty List) now boosts only Santa's next **smash attack or special** (×1.25 damage, ×1.15 knockback, within 8 s), not any hit. Santa now wins about 60% in bot matches.
- The other five are unchanged.

**Frozen Pond** (seasonal, Christmas, Dec 1–31, alongside the Winter Village):
- The main floor is **ice**: a platform flag `ice` makes ground friction ×0.16 and ground acceleration ×0.4 (`MOVEMENT.iceFriction`, `iceAccel`), so fighters slide when they stop or turn. Only the pond's floor is icy; the pass-through platforms are not. Deterministic, part of the sim (a `Fighter.onIce` flag), so the protocol version is bumped.
- Pass-through platforms: a wooden dock (left), a fallen log (right), an arched footbridge (high middle). Same blast zones as the city stages.
- Look (`client/src/pondStage.ts`): a bright winter day, snowy mountains and a pine forest, the ice slab with streaks and a moving sheen, icicles, light snowfall.

**Holiday music and sounds** (all synthesized, ADR-0010):
- On the Christmas stages (Winter Village, Frozen Pond) a quiet bell arrangement of **"Jingle Bells"** (James Lord Pierpont, 1857, public domain) plays through the fight and its results, over an oom-pah bass and sleigh bells (`client/src/holidayMusic.ts`). It stops on returning to the menus; M mutes it with everything else. No music on the other stages.
- Christmas sounds: snowballs and avalanches whoosh and crunch instead of booming; presents and toys jingle; the Reindeer's red nose beam rings; a sleigh-bell jingle plays when a Christmas fighter's signature meter fills.

## Alternatives considered

- **An original tune:** possible, but a public-domain carol is instantly festive and carries no copying risk (Hard rule 3 is about other games' assets).
- **Music everywhere in December:** more intrusive; kept to the stages that are Christmas-themed.
- **Ice on every platform:** made recovering onto the small platforms frustrating; the slide is the stage's one gimmick.
- **Nerfing Santa's numbers only:** the Coal on every hit was the real cause; numbers alone would have gutted his moves.

## Consequences

- `PROTOCOL_VERSION` bumped (new StageId, Fighter state).
- Future seasonal stages can reuse the `ice` platform flag and the music player pattern (another season's tune).
- Balance numbers are from CPU matches; human playtesting may move them again.
